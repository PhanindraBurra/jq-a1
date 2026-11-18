import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuditService } from '../audit/audit.service';
import * as bcrypt from 'bcrypt';

describe('AuthService (OWASP ASVS Level 2 Verification)', () => {
  let authService: AuthService;
  let auditService: AuditService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: AuditService,
          useValue: {
            logEvent: jest.fn().mockResolvedValue({ id: 'mock-audit-id' })
          }
        }
      ]
    }).compile();

    authService = module.get<AuthService>(AuthService);
    auditService = module.get<AuditService>(AuditService);
  });

  describe('Password Hashing & Strength', () => {
    it('should hash passwords with bcrypt cost factor 12', async () => {
      const plain = 'TestPassword123!';
      const hash = await authService.hashPassword(plain);

      expect(hash).toBeDefined();
      expect(hash.startsWith('$2b$12$') || hash.startsWith('$2a$12$')).toBe(true);
      const isMatch = await bcrypt.compare(plain, hash);
      expect(isMatch).toBe(true);
    });

    it('should reject passwords shorter than 6 characters', async () => {
      await expect(authService.hashPassword('12345')).rejects.toThrow();
    });
  });

  describe('Authentication & Account Lockout (ASVS Rate Limiting)', () => {
    it('should authenticate valid credentials and issue JWT token', async () => {
      const result = await authService.login({
        username: 'admin',
        password: 'Quarry@Admin2026!'
      });

      expect(result).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user.username).toBe('admin');
      expect(result.user.roles).toContain('Super Admin');
      expect(auditService.logEvent).toHaveBeenCalled();
    });

    it('should reject invalid password and increment failed attempts', async () => {
      await expect(
        authService.login({
          username: 'admin',
          password: 'WrongPassword!'
        })
      ).rejects.toThrow(UnauthorizedException);

      const user = authService.getUser('admin');
      expect(user?.failedAttempts).toBe(1);
    });

    it('should lock account after 5 consecutive failed login attempts', async () => {
      // 4 failed attempts
      for (let i = 1; i <= 4; i++) {
        await expect(
          authService.login({
            username: 'billing',
            password: 'WrongPassword!'
          })
        ).rejects.toThrow(UnauthorizedException);
      }

      const userBeforeLock = authService.getUser('billing');
      expect(userBeforeLock?.failedAttempts).toBe(4);
      expect(userBeforeLock?.lockedUntil).toBeUndefined();

      // 5th failed attempt -> locks account
      await expect(
        authService.login({
          username: 'billing',
          password: 'WrongPassword!'
        })
      ).rejects.toThrow(/Account locked for 15 minutes/);

      const userAfterLock = authService.getUser('billing');
      expect(userAfterLock?.failedAttempts).toBe(5);
      expect(userAfterLock?.lockedUntil).toBeDefined();

      // Subsequent attempt during lockout should be rejected immediately
      await expect(
        authService.login({
          username: 'billing',
          password: 'Billing@2026' // even with correct password!
        })
      ).rejects.toThrow(/Account is temporarily locked/);
    });

    it('should reject inactive users even with correct password', async () => {
      const user = authService.getUser('accountant');
      if (user) {
        user.isActive = false;
      }

      await expect(
        authService.login({
          username: 'accountant',
          password: 'Accountant@2026'
        })
      ).rejects.toThrow(/Account has been deactivated/);
    });
  });
});
