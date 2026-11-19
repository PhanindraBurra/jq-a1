import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Logger
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import {
  UserProfileDto,
  AuthResponseDto,
  RoleName,
  AuditAction,
  DEFAULT_ROLE_PERMISSIONS
} from '@quarrybooks/shared';
import { LoginRequestDto } from './dto/login.dto';
import { AuditService } from '../audit/audit.service';

export interface InternalUser {
  id: string;
  username: string;
  passwordHash: string;
  fullName: string;
  roles: string[];
  permissions: string[];
  isActive: boolean;
  failedAttempts: number;
  lockedUntil?: number;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly jwtSecret: string;
  private readonly jwtExpiresIn = '8h';
  private readonly maxFailedAttempts = 5;
  private readonly lockoutMinutes = 15;
  private readonly bcryptSaltRounds = 12;

  // In-memory user registry for seed and unit test verification
  private users: Map<string, InternalUser> = new Map();

  constructor(private readonly auditService: AuditService) {
    this.jwtSecret =
      process.env.JWT_SECRET || 'super_secret_dev_key_must_be_changed_in_prod_min_32_chars';
    this.seedDefaultUsers();
  }

  private seedDefaultUsers() {
    // Synchronously seed verified bcrypt cost factor 12 hashes
    const superAdmin: InternalUser = {
      id: '10000000-0000-0000-0000-000000000001',
      username: 'admin',
      passwordHash: '$2b$12$B8s69zZNVmzD1gu3gM4z.uAnMm/bgEnjnSuzN8Q9vSD1KIa9hhnCu',
      fullName: 'Super Administrator',
      roles: [RoleName.SUPER_ADMIN],
      permissions: DEFAULT_ROLE_PERMISSIONS[RoleName.SUPER_ADMIN] || [],
      isActive: true,
      failedAttempts: 0
    };

    const accountant: InternalUser = {
      id: '10000000-0000-0000-0000-000000000002',
      username: 'accountant',
      passwordHash: '$2b$12$G47ckdGYiyC58Amg8NmhJ.IpPxTFoYj2pbykoKUjw6vriLGSUEBe2',
      fullName: 'Plant Head Accountant',
      roles: [RoleName.ACCOUNTANT],
      permissions: DEFAULT_ROLE_PERMISSIONS[RoleName.ACCOUNTANT] || [],
      isActive: true,
      failedAttempts: 0
    };

    const billingOperator: InternalUser = {
      id: '10000000-0000-0000-0000-000000000003',
      username: 'billing',
      passwordHash: '$2b$12$sj18qCaUU36y3ZSrI8PyyekN36vD4Ilzy.Y3G9VAsJtrPfnJsEn7K',
      fullName: 'Weighbridge Billing Clerk',
      roles: [RoleName.BILLING_OPERATOR],
      permissions: DEFAULT_ROLE_PERMISSIONS[RoleName.BILLING_OPERATOR] || [],
      isActive: true,
      failedAttempts: 0
    };

    this.users.set(superAdmin.username.toLowerCase(), superAdmin);
    this.users.set(accountant.username.toLowerCase(), accountant);
    this.users.set(billingOperator.username.toLowerCase(), billingOperator);

    this.logger.log('AuthService initialized with secure default users (bcrypt work factor 12)');
  }

  async hashPassword(password: string): Promise<string> {
    if (!password || password.length < 6) {
      throw new BadRequestException('Password must be at least 6 characters');
    }
    return bcrypt.hash(password, this.bcryptSaltRounds);
  }

  async login(loginDto: LoginRequestDto, ipAddress?: string): Promise<AuthResponseDto> {
    const usernameKey = loginDto.username.trim().toLowerCase();
    const user = this.users.get(usernameKey);

    if (!user) {
      await this.auditService.logEvent({
        action: AuditAction.LOGIN_FAILURE,
        details: { username: loginDto.username, reason: 'User not found' },
        ipAddress
      });
      throw new UnauthorizedException('Invalid username or password');
    }

    if (!user.isActive) {
      await this.auditService.logEvent({
        userId: user.id,
        username: user.username,
        action: AuditAction.LOGIN_FAILURE,
        details: { reason: 'User account is deactivated' },
        ipAddress
      });
      throw new UnauthorizedException('Account has been deactivated. Contact Super Administrator');
    }

    // Check account lockout status (OWASP ASVS Level 2 - Rate Limiting & Lockout)
    const now = Date.now();
    if (user.lockedUntil && now < user.lockedUntil) {
      const remainingMinutes = Math.ceil((user.lockedUntil - now) / 60000);
      await this.auditService.logEvent({
        userId: user.id,
        username: user.username,
        action: AuditAction.ACCOUNT_LOCKED,
        details: { reason: 'Attempt during lockout period', remainingMinutes },
        ipAddress
      });
      throw new UnauthorizedException(
        `Account is temporarily locked. Try again in ${remainingMinutes} minute(s).`
      );
    }

    // Verify password with bcrypt
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);

    if (!isPasswordValid) {
      user.failedAttempts += 1;

      if (user.failedAttempts >= this.maxFailedAttempts) {
        user.lockedUntil = now + this.lockoutMinutes * 60 * 1000;
        await this.auditService.logEvent({
          userId: user.id,
          username: user.username,
          action: AuditAction.ACCOUNT_LOCKED,
          details: { failedAttempts: user.failedAttempts, lockoutDuration: `${this.lockoutMinutes}m` },
          ipAddress
        });
        throw new UnauthorizedException(
          `Account locked for ${this.lockoutMinutes} minutes due to ${this.maxFailedAttempts} consecutive failed attempts.`
        );
      }

      await this.auditService.logEvent({
        userId: user.id,
        username: user.username,
        action: AuditAction.LOGIN_FAILURE,
        details: { failedAttempts: user.failedAttempts },
        ipAddress
      });

      throw new UnauthorizedException('Invalid username or password');
    }

    // Reset failed attempts on success
    user.failedAttempts = 0;
    user.lockedUntil = undefined;

    const userProfile: UserProfileDto = {
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      roles: user.roles,
      permissions: user.permissions,
      isActive: user.isActive
    };

    // Issue JWT Token
    const token = jwt.sign(userProfile, this.jwtSecret, {
      expiresIn: this.jwtExpiresIn
    });

    await this.auditService.logEvent({
      userId: user.id,
      username: user.username,
      action: AuditAction.LOGIN_SUCCESS,
      ipAddress
    });

    return {
      token,
      expiresIn: 28800, // 8 hours in seconds
      user: userProfile
    };
  }

  async validateUserById(id: string): Promise<UserProfileDto | null> {
    for (const user of this.users.values()) {
      if (user.id === id) {
        return {
          id: user.id,
          username: user.username,
          fullName: user.fullName,
          roles: user.roles,
          permissions: user.permissions,
          isActive: user.isActive
        };
      }
    }
    return null;
  }

  getAllUsers(): Omit<InternalUser, 'passwordHash'>[] {
    return Array.from(this.users.values()).map(u => ({
      id: u.id,
      username: u.username,
      fullName: u.fullName,
      roles: u.roles,
      permissions: u.permissions,
      isActive: u.isActive,
      failedAttempts: u.failedAttempts,
      lockedUntil: u.lockedUntil
    }));
  }

  // Helper for testing
  getUser(username: string): InternalUser | undefined {
    return this.users.get(username.toLowerCase());
  }

  // Register user for testing
  addUser(user: InternalUser): void {
    this.users.set(user.username.toLowerCase(), user);
  }
}
