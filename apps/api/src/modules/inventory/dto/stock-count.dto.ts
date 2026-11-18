import { IsNotEmpty, IsString, IsNumber, IsOptional, Min, IsUUID, IsDateString, IsBoolean } from 'class-validator';

export class CreateStockCountRequestDto {
  @IsNotEmpty()
  @IsUUID()
  companyId: string;

  @IsNotEmpty()
  @IsDateString()
  auditDate: string;

  @IsNotEmpty()
  @IsUUID()
  materialId: string;

  @IsNotEmpty()
  @IsString()
  materialName: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  physicalStockMt: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class ApproveStockCountRequestDto {
  @IsNotEmpty()
  @IsBoolean()
  approved: boolean;

  @IsOptional()
  @IsString()
  rejectionReason?: string;
}
