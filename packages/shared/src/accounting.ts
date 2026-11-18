export enum VoucherType {
  RECEIPT = 'RECEIPT',
  PAYMENT = 'PAYMENT',
  CONTRA = 'CONTRA',
  JOURNAL = 'JOURNAL',
  SALES = 'SALES',
  PURCHASE = 'PURCHASE'
}

export enum LedgerGroupType {
  ASSETS = 'ASSETS',
  LIABILITIES = 'LIABILITIES',
  EQUITY = 'EQUITY',
  INCOME = 'INCOME',
  EXPENSES = 'EXPENSES'
}

export interface VoucherLineDto {
  ledgerId: string;
  debit: string; // Decimal string representation e.g. "12500.00"
  credit: string; // Decimal string representation e.g. "0.00"
  narration?: string;
}

export interface PostVoucherDto {
  companyId: string;
  financialYearId: string;
  voucherType: VoucherType;
  voucherNumber: string;
  date: string; // ISO Date YYYY-MM-DD
  lines: VoucherLineDto[];
  narration?: string;
  referenceNo?: string;
}
