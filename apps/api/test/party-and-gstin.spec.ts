import { PartyService } from '../src/modules/masters/party.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { PartyType, isValidGSTIN } from '@quarrybooks/shared';

describe('Party Master & GSTIN Validation (REQ-A02 Verification)', () => {
  let partyService: PartyService;
  let auditService: AuditService;

  beforeEach(() => {
    auditService = {
      logEvent: jest.fn().mockResolvedValue({ id: 'mock-audit-id' })
    } as unknown as AuditService;

    partyService = new PartyService(auditService);
  });

  describe('Indian GSTIN Format Validation', () => {
    it('should validate compliant 15-character GSTINs', () => {
      expect(isValidGSTIN('37AAAAJ1234A1Z5')).toBe(true); // Valid AP state code 37
      expect(isValidGSTIN('37AABCS1429B1ZB')).toBe(true);
      expect(isValidGSTIN('29ABCDE1234F1Z5')).toBe(true); // Karnataka 29
    });

    it('should reject invalid or malformed GSTINs', () => {
      expect(isValidGSTIN('')).toBe(false);
      expect(isValidGSTIN('12345')).toBe(false); // too short
      expect(isValidGSTIN('37AAAAJ1234A1Z')).toBe(false); // 14 chars
      expect(isValidGSTIN('37AAAAJ1234A1Z5EXTRA')).toBe(false); // too long
      expect(isValidGSTIN('XXAAAAJ1234A1Z5')).toBe(false); // non-numeric state code
    });
  });

  describe('Party Master Management', () => {
    it('should create customer with credit limits and terms', async () => {
      const customer = await partyService.createParty({
        companyId: '50000000-0000-0000-0000-000000000001',
        partyType: PartyType.CUSTOMER,
        partyCode: 'CUST-NEW-01',
        name: 'Balaji ReadyMix Concrete Plant',
        gstin: '37AABCB9912D1Z9',
        phone: '+91 99887 76655',
        creditLimit: '750000.00',
        creditDays: 45
      });

      expect(customer).toBeDefined();
      expect(customer.partyCode).toBe('CUST-NEW-01');
      expect(customer.creditLimit).toBe('750000.00');
      expect(customer.creditDays).toBe(45);
      expect(customer.balanceType).toBe('DR');
    });

    it('should reject duplicate party codes', async () => {
      await expect(
        partyService.createParty({
          companyId: '50000000-0000-0000-0000-000000000001',
          partyType: PartyType.CUSTOMER,
          partyCode: 'CUST-001', // Already seeded
          name: 'Duplicate Code Co',
          phone: '+91 91234 56789'
        })
      ).rejects.toThrow(/already exists/);
    });

    it('should reject negative credit limits', async () => {
      await expect(
        partyService.createParty({
          companyId: '50000000-0000-0000-0000-000000000001',
          partyType: PartyType.CUSTOMER,
          partyCode: 'CUST-NEG',
          name: 'Negative Credit Co',
          phone: '+91 91234 56789',
          creditLimit: '-5000.00'
        })
      ).rejects.toThrow(/Credit limit cannot be negative/);
    });
  });
});
