import { IsNotEmpty, IsString, IsEnum, IsNumber, IsOptional, IsBoolean, Min } from 'class-validator';
import { WeighbridgeMode, MeasurementBasis } from '@quarrybooks/shared';

export class CreateWeighmentDto {
  @IsNotEmpty()
  @IsString()
  companyId: string;

  @IsNotEmpty()
  @IsString()
  tripId: string;

  @IsNotEmpty()
  @IsString()
  vehicleNumber: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  grossWeightMt: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  tareWeightMt: number;

  @IsOptional()
  @IsBoolean()
  isManualReading?: boolean;

  @IsOptional()
  @IsString()
  weighbridgeOperatorName?: string;
}

export class CreateExternalSlipDto {
  @IsNotEmpty()
  @IsString()
  companyId: string;

  @IsNotEmpty()
  @IsString()
  tripId: string;

  @IsNotEmpty()
  @IsString()
  vehicleNumber: string;

  @IsNotEmpty()
  @IsString()
  externalWeighbridgeName: string;

  @IsNotEmpty()
  @IsString()
  externalSlipNumber: string;

  @IsNotEmpty()
  @IsString()
  externalSlipDate: string;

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
  weighbridgeOperatorName?: string;
}

export class CreateManualQuantityDto {
  @IsNotEmpty()
  @IsString()
  companyId: string;

  @IsNotEmpty()
  @IsString()
  tripId: string;

  @IsNotEmpty()
  @IsString()
  vehicleNumber: string;

  @IsNotEmpty()
  @IsString()
  manualUom: string; // 'MT' | 'BRASS' | 'CFT'

  @IsNotEmpty()
  @IsNumber()
  @Min(0.01)
  manualQuantity: number;

  @IsNotEmpty()
  @IsEnum(MeasurementBasis)
  measurementBasis: MeasurementBasis;

  @IsNotEmpty()
  @IsString()
  manualApprovedBy: string;

  @IsNotEmpty()
  @IsString()
  manualReason: string;
}

export class UpdateVehicleSettingsDto {
  @IsNotEmpty()
  @IsString()
  companyId: string;

  @IsNotEmpty()
  @IsEnum(WeighbridgeMode)
  activeWeighbridgeMode: WeighbridgeMode;

  @IsOptional()
  @IsNumber()
  @Min(0)
  tareTolerancePercent?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  turnaroundThresholdMinutes?: number;

  @IsOptional()
  @IsString()
  gatePassPrefix?: string;

  @IsOptional()
  @IsBoolean()
  allowManualOverride?: boolean;

  @IsOptional()
  @IsBoolean()
  hardwareIntegrationEnabled?: boolean;
}
