import { IsNotEmpty, IsString, IsNumber, IsOptional, Min, IsUUID, IsDateString } from 'class-validator';

export class CreateInwardSlipRequestDto {
  @IsNotEmpty()
  @IsUUID()
  companyId: string;

  @IsNotEmpty()
  @IsDateString()
  inwardDate: string;

  @IsOptional()
  @IsString()
  timeIn?: string;

  @IsOptional()
  @IsString()
  timeOut?: string;

  @IsNotEmpty()
  @IsString()
  vehicleNumber: string;

  @IsOptional()
  @IsString()
  driverName?: string;

  @IsOptional()
  @IsUUID()
  supplierPartyId?: string;

  @IsOptional()
  @IsString()
  supplierName?: string;

  @IsOptional()
  @IsString()
  quarryPitSource?: string;

  @IsNotEmpty()
  @IsUUID()
  materialId: string;

  @IsNotEmpty()
  @IsString()
  materialName: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  grossWeightMt: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  tareWeightMt: number;

  @IsOptional()
  @IsString()
  royaltyPermitNumber?: string;

  @IsOptional()
  @IsString()
  transitPassNumber?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}
