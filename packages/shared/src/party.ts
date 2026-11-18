export enum PartyType {
  CUSTOMER = 'CUSTOMER',
  SUPPLIER = 'SUPPLIER',
  TRANSPORTER = 'TRANSPORTER'
}

export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function isValidGSTIN(gstin: string): boolean {
  if (!gstin) return false;
  return GSTIN_REGEX.test(gstin.trim().toUpperCase());
}

export interface PartyDto {
  id: string;
  companyId: string;
  ledgerId?: string;
  partyType: PartyType;
  partyCode: string;
  name: string;
  tradeName?: string;
  gstin?: string;
  pan?: string;
  stateCode?: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  billingAddress?: string;
  deliverySite?: string;
  creditLimit: string; // Decimal string e.g. "500000.00"
  creditDays: number; // e.g. 30
  openingBalance: string;
  balanceType: 'DR' | 'CR';
  currentBalance: string;
  isActive: boolean;
}
