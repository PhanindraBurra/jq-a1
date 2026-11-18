export enum RoleName {
  SUPER_ADMIN = 'Super Admin',
  ACCOUNTANT = 'Accountant',
  BILLING_OPERATOR = 'Billing Operator',
  STORE_KEEPER = 'Store / Inventory Keeper',
  AUDITOR = 'Auditor'
}

export interface RoleDefinition {
  name: RoleName;
  description: string;
  isSystem: boolean;
}
