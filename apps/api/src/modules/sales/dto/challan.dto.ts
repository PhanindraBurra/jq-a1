import { IsNotEmpty, IsString, IsNumber, IsOptional, Min, IsUUID, IsDateString } from 'class-validator';

export class CreateDeliveryChallanRequestDto {
  @IsNotEmpty()
  @IsUUID()
  companyId: string;

  @IsNotEmpty()
  @IsDateString()
  dispatchDate: string;

  @IsNotEmpty()
  @IsUUID()
  customerPartyId: string;

  @IsNotEmpty()
  @IsString()
  customerName: string;

  @IsNotEmpty()
  @IsString()
  vehicleNumber: string;

  @IsOptional()
  @IsString()
  driverName?: string;

  @IsNotEmpty()
  @IsString()
  destinationSite: string;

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

  @IsNotEmpty()
  @IsString()
  idempotencyKey: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}
