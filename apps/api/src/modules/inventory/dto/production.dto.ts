import { IsNotEmpty, IsString, IsNumber, IsOptional, Min, IsUUID, IsDateString, IsArray, ValidateNested, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductionOutputLineRequestDto {
  @IsNotEmpty()
  @IsUUID()
  materialId: string;

  @IsNotEmpty()
  @IsString()
  materialName: string;

  @IsOptional()
  @IsString()
  gradeSize?: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0.001)
  quantityProducedMt: number;

  @IsOptional()
  @IsNumber()
  outputPercentage?: number;
}

export class CreateProductionRunRequestDto {
  @IsNotEmpty()
  @IsUUID()
  companyId: string;

  @IsNotEmpty()
  @IsDateString()
  runDate: string;

  @IsNotEmpty()
  @IsIn(['Day', 'Night', 'General'])
  shift: 'Day' | 'Night' | 'General';

  @IsOptional()
  @IsString()
  crusherUnit?: string;

  @IsOptional()
  @IsString()
  startTime?: string;

  @IsOptional()
  @IsString()
  endTime?: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  machineHours: number;

  @IsOptional()
  @IsNumber()
  electricityKwh?: number;

  @IsNotEmpty()
  @IsUUID()
  rawMaterialId: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0.001)
  rawMaterialConsumedMt: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductionOutputLineRequestDto)
  outputs: ProductionOutputLineRequestDto[];

  @IsOptional()
  @IsString()
  remarks?: string;
}
