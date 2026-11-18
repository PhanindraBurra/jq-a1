import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException
} from '@nestjs/common';
import { CompanyDto, FinancialYearDto, AuditAction } from '@quarrybooks/shared';
import { CreateCompanyDto, CreateFinancialYearDto } from './dto/company.dto';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class CompanyService {
  private companies: Map<string, CompanyDto> = new Map();
  private financialYears: Map<string, FinancialYearDto> = new Map();

  constructor(private readonly auditService: AuditService) {
    this.seedDefaultCompany();
  }

  private seedDefaultCompany() {
    const defaultCompany: CompanyDto = {
      id: '50000000-0000-0000-0000-000000000001',
      name: 'Jetty Satyanarayana & Others',
      tradeName: 'Jetty Stone Crushing Unit',
      gstin: '37AAAAJ1234A1Z5',
      pan: 'AAAAJ1234A',
      stateCode: '37', // Andhra Pradesh
      phone: '+91 98480 12345',
      email: 'accounts@jettysatyanarayana.com',
      address: 'Sy. No. 142/2, Quarry Site, Stone Crushing Zone, Andhra Pradesh',
      currency: 'INR'
    };

    const defaultFY: FinancialYearDto = {
      id: '60000000-0000-0000-0000-000000000001',
      companyId: defaultCompany.id,
      code: '2026-27',
      startDate: '2026-04-01',
      endDate: '2027-03-31',
      isCurrent: true,
      isLocked: false
    };

    this.companies.set(defaultCompany.id, defaultCompany);
    this.financialYears.set(defaultFY.id, defaultFY);
  }

  async getCompany(id?: string): Promise<CompanyDto> {
    if (id) {
      const company = this.companies.get(id);
      if (!company) throw new NotFoundException('Company not found');
      return company;
    }
    // Return primary active company
    const first = Array.from(this.companies.values())[0];
    if (!first) throw new NotFoundException('No company configured');
    return first;
  }

  async updateCompany(id: string, dto: Partial<CreateCompanyDto>, userId?: string): Promise<CompanyDto> {
    const company = await this.getCompany(id);
    const updated: CompanyDto = {
      ...company,
      ...dto
    };
    this.companies.set(id, updated);

    await this.auditService.logEvent({
      userId,
      action: AuditAction.UPDATE,
      entityType: 'Company',
      entityId: id,
      details: { updatedFields: Object.keys(dto) }
    });

    return updated;
  }

  async getFinancialYears(companyId: string): Promise<FinancialYearDto[]> {
    return Array.from(this.financialYears.values()).filter(
      (fy) => fy.companyId === companyId
    );
  }

  async getCurrentFinancialYear(companyId: string): Promise<FinancialYearDto> {
    const list = await this.getFinancialYears(companyId);
    const current = list.find((fy) => fy.isCurrent);
    if (!current) throw new NotFoundException('Current financial year not configured');
    return current;
  }

  async createFinancialYear(
    dto: CreateFinancialYearDto,
    userId?: string
  ): Promise<FinancialYearDto> {
    const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2);
    const fy: FinancialYearDto = {
      id,
      companyId: dto.companyId,
      code: dto.code,
      startDate: dto.startDate,
      endDate: dto.endDate,
      isCurrent: false,
      isLocked: false
    };

    this.financialYears.set(id, fy);

    await this.auditService.logEvent({
      userId,
      action: AuditAction.CREATE,
      entityType: 'FinancialYear',
      entityId: id,
      details: { code: dto.code }
    });

    return fy;
  }

  async setPeriodLock(
    fyId: string,
    isLocked: boolean,
    userId?: string
  ): Promise<FinancialYearDto> {
    const fy = this.financialYears.get(fyId);
    if (!fy) throw new NotFoundException('Financial year not found');

    fy.isLocked = isLocked;
    fy.lockedAt = isLocked ? new Date().toISOString() : undefined;
    fy.lockedBy = isLocked ? userId : undefined;

    await this.auditService.logEvent({
      userId,
      action: AuditAction.PERIOD_LOCK,
      entityType: 'FinancialYear',
      entityId: fyId,
      details: { code: fy.code, isLocked }
    });

    return fy;
  }

  async assertDateNotInLockedPeriod(companyId: string, transactionDate: string): Promise<void> {
    const dateObj = new Date(transactionDate);
    if (isNaN(dateObj.getTime())) {
      throw new BadRequestException('Invalid transaction date format. Expected YYYY-MM-DD');
    }

    const years = await this.getFinancialYears(companyId);
    for (const fy of years) {
      const start = new Date(fy.startDate);
      const end = new Date(fy.endDate);

      if (dateObj >= start && dateObj <= end) {
        if (fy.isLocked) {
          throw new ForbiddenException(
            `Transaction date ${transactionDate} falls in locked Financial Year (${fy.code}). Edits are prohibited.`
          );
        }
      }
    }
  }
}
