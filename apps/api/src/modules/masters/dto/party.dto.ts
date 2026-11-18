import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsOptional,
  Matches,
  IsInt,
  Min,
  IsBoolean
} from 'class-validator';
import { PartyType, GSTIN_REGEX } from '@quarrybooks/shared';

export class CreatePartyDto {
  @IsNotEmpty({ message: 'Company ID is required' })
  @IsString()
  companyId!: string;

  @IsNotEmpty({ message: 'Party type is required' })
  @IsEnum(PartyType, { message: 'Party type must be CUSTOMER, SUPPLIER, or TRANSPORTER' })
  partyType!: PartyType;

  @IsNotEmpty({ message: 'Party code is required' })
  @IsString()
  partyCode!: string;

  @IsNotEmpty({ message: 'Party name is required' })
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  tradeName?: string;

  @IsOptional()
  @Matches(GSTIN_REGEX, { message: 'Invalid GSTIN format (e.g. 37AAAAJ1234A1Z5)' })
  gstin?: string;

  @IsOptional()
  @IsString()
  pan?: string;

  @IsOptional()
  @IsString()
  contactPerson?: string;

  @IsNotEmpty({ message: 'Phone number is required' })
  @IsString()
  phone!: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  billingAddress?: string;

  @IsOptional()
  @IsString()
  deliverySite?: string;

  @IsOptional()
  @IsString()
  creditLimit?: string; // Decimal string e.g. "500000.00"

  @IsOptional()
  @IsInt()
  @Min(0, { message: 'Credit days cannot be negative' })
  creditDays?: number;

  @IsOptional()
  @IsString()
  openingBalance?: string;

  @IsOptional()
  balanceType?: 'DR' | 'CR';

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
