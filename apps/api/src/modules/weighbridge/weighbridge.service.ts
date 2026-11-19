import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import Decimal from 'decimal.js';
import * as crypto from 'crypto';
import {
  WeighmentTicketDto,
  WeighbridgeMode,
  MeasurementBasis,
  VehicleSettingsDto,
  TripStatus,
  AuditAction
} from '@quarrybooks/shared';
import { CreateWeighmentDto, CreateExternalSlipDto, CreateManualQuantityDto, UpdateVehicleSettingsDto } from './dto/weighbridge.dto';
import { AuditService } from '../audit/audit.service';
import { VehiclesService } from '../vehicles/vehicles.service';

@Injectable()
export class WeighbridgeService {
  private tickets: Map<string, WeighmentTicketDto> = new Map();
  private settings: Map<string, VehicleSettingsDto> = new Map();
  private ticketCounter = 1;

  constructor(
    private readonly auditService: AuditService,
    private readonly vehiclesService: VehiclesService
  ) {
    this.seedDefaultSettings();
  }

  private seedDefaultSettings() {
    const defaultCompanyId = '50000000-0000-0000-0000-000000000001';
    this.settings.set(defaultCompanyId, {
      companyId: defaultCompanyId,
      activeWeighbridgeMode: WeighbridgeMode.ON_SITE,
      tareTolerancePercent: 2.0,
      turnaroundThresholdMinutes: 60,
      gatePassPrefix: 'GP-',
      allowManualOverride: true,
      hardwareIntegrationEnabled: false,
      updatedAt: new Date().toISOString(),
      updatedBy: 'System Administrator'
    });
  }

  // --- WEIGHBRIDGE SETTINGS ---

  async getSettings(companyId: string): Promise<VehicleSettingsDto> {
    let setting = this.settings.get(companyId);
    if (!setting) {
      setting = {
        companyId,
        activeWeighbridgeMode: WeighbridgeMode.ON_SITE,
        tareTolerancePercent: 2.0,
        turnaroundThresholdMinutes: 60,
        gatePassPrefix: 'GP-',
        allowManualOverride: true,
        hardwareIntegrationEnabled: false,
        updatedAt: new Date().toISOString(),
        updatedBy: 'System Administrator'
      };
      this.settings.set(companyId, setting);
    }
    return setting;
  }

  async updateSettings(dto: UpdateVehicleSettingsDto, user?: any): Promise<VehicleSettingsDto> {
    const current = await this.getSettings(dto.companyId);
    const updated: VehicleSettingsDto = {
      ...current,
      ...dto,
      updatedAt: new Date().toISOString(),
      updatedBy: user?.name || 'Administrator'
    };

    this.settings.set(dto.companyId, updated);

    await this.auditService.logEvent({
      userId: user?.id,
      username: user?.name || 'Administrator',
      action: AuditAction.UPDATE,
      entityType: 'WEIGHBRIDGE_SETTINGS',
      entityId: dto.companyId,
      details: {
        previousMode: current.activeWeighbridgeMode,
        newMode: updated.activeWeighbridgeMode,
        tareTolerancePercent: updated.tareTolerancePercent
      }
    });

    return updated;
  }

  // --- MODE A: ON-SITE WEIGHBRIDGE ---

  async recordOnSiteWeighment(dto: CreateWeighmentDto, user?: any): Promise<WeighmentTicketDto> {
    if (dto.grossWeightMt < dto.tareWeightMt) {
      throw new BadRequestException(
        `Gross weight (${dto.grossWeightMt} MT) cannot be less than Tare weight (${dto.tareWeightMt} MT).`
      );
    }

    const netWeightMt = new Decimal(dto.grossWeightMt)
      .minus(dto.tareWeightMt)
      .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
      .toNumber();

    const ticketSeq = String(this.ticketCounter++).padStart(4, '0');
    const ticketNumber = `WT-${new Date().getFullYear()}-${ticketSeq}`;

    const ticket: WeighmentTicketDto = {
      id: crypto.randomUUID(),
      ticketNumber,
      companyId: dto.companyId,
      tripId: dto.tripId,
      vehicleNumber: dto.vehicleNumber.toUpperCase(),
      mode: WeighbridgeMode.ON_SITE,
      measurementBasis: MeasurementBasis.ELECTRONIC_WEIGHBRIDGE,
      grossWeightMt: dto.grossWeightMt,
      tareWeightMt: dto.tareWeightMt,
      netWeightMt,
      weighbridgeOperatorName: dto.weighbridgeOperatorName || user?.name || 'Weighbridge Operator',
      ticketTimestamp: new Date().toISOString(),
      isManualReading: dto.isManualReading ?? true
    };

    this.tickets.set(ticket.id, ticket);

    // Update associated gate trip
    await this.vehiclesService.updateTripWeighment(dto.tripId, {
      grossWeightMt: dto.grossWeightMt,
      tareWeightMt: dto.tareWeightMt,
      netWeightMt,
      weighmentTicketId: ticket.id,
      measurementMode: WeighbridgeMode.ON_SITE,
      status: TripStatus.QUANTITY_VERIFIED
    });

    await this.auditService.logEvent({
      userId: user?.id,
      username: user?.name || 'Weighbridge Operator',
      action: AuditAction.CREATE,
      entityType: 'WEIGHMENT_TICKET',
      entityId: ticket.id,
      details: { ticketNumber, mode: 'ON_SITE', netWeightMt }
    });

    return ticket;
  }

  // --- MODE B: EXTERNAL WEIGHBRIDGE ---

  async recordExternalSlip(dto: CreateExternalSlipDto, user?: any): Promise<WeighmentTicketDto> {
    if (dto.grossWeightMt < dto.tareWeightMt) {
      throw new BadRequestException(
        `Gross weight (${dto.grossWeightMt} MT) cannot be less than Tare weight (${dto.tareWeightMt} MT) on external slip.`
      );
    }

    const netWeightMt = new Decimal(dto.grossWeightMt)
      .minus(dto.tareWeightMt)
      .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
      .toNumber();

    const ticketSeq = String(this.ticketCounter++).padStart(4, '0');
    const ticketNumber = `EXT-${new Date().getFullYear()}-${ticketSeq}`;

    const ticket: WeighmentTicketDto = {
      id: crypto.randomUUID(),
      ticketNumber,
      companyId: dto.companyId,
      tripId: dto.tripId,
      vehicleNumber: dto.vehicleNumber.toUpperCase(),
      mode: WeighbridgeMode.EXTERNAL,
      measurementBasis: MeasurementBasis.EXTERNAL_SLIP,
      grossWeightMt: dto.grossWeightMt,
      tareWeightMt: dto.tareWeightMt,
      netWeightMt,
      externalWeighbridgeName: dto.externalWeighbridgeName,
      externalSlipNumber: dto.externalSlipNumber,
      externalSlipDate: dto.externalSlipDate,
      weighbridgeOperatorName: dto.weighbridgeOperatorName || user?.name || 'Gate Operator',
      ticketTimestamp: new Date().toISOString(),
      isManualReading: true
    };

    this.tickets.set(ticket.id, ticket);

    await this.vehiclesService.updateTripWeighment(dto.tripId, {
      grossWeightMt: dto.grossWeightMt,
      tareWeightMt: dto.tareWeightMt,
      netWeightMt,
      weighmentTicketId: ticket.id,
      measurementMode: WeighbridgeMode.EXTERNAL,
      status: TripStatus.QUANTITY_VERIFIED
    });

    await this.auditService.logEvent({
      userId: user?.id,
      username: user?.name || 'Gate Operator',
      action: AuditAction.CREATE,
      entityType: 'EXTERNAL_WEIGHMENT_SLIP',
      entityId: ticket.id,
      details: {
        ticketNumber,
        externalWeighbridge: dto.externalWeighbridgeName,
        slipNumber: dto.externalSlipNumber,
        netWeightMt
      }
    });

    return ticket;
  }

  // --- MODE C: MANUAL QUANTITY ENTRY ---

  async recordManualQuantity(dto: CreateManualQuantityDto, user?: any): Promise<WeighmentTicketDto> {
    let netWeightMt: number;
    let basis = dto.measurementBasis;

    const uomUpper = dto.manualUom.trim().toUpperCase();
    if (uomUpper === 'BRASS') {
      // 1 Brass = 100 CFT = 4.00 MT
      netWeightMt = new Decimal(dto.manualQuantity).times(4.00).toNumber();
      basis = MeasurementBasis.MANUAL_VOLUMETRIC_BRASS;
    } else if (uomUpper === 'CFT') {
      // 100 CFT = 4.00 MT => 1 CFT = 0.04 MT
      netWeightMt = new Decimal(dto.manualQuantity).div(100).times(4.00).toNumber();
      basis = MeasurementBasis.MANUAL_VOLUMETRIC_CFT;
    } else {
      netWeightMt = Number(dto.manualQuantity);
      basis = MeasurementBasis.MANUAL_ESTIMATED_MT;
    }

    const ticketSeq = String(this.ticketCounter++).padStart(4, '0');
    const ticketNumber = `MQ-${new Date().getFullYear()}-${ticketSeq}`;

    const ticket: WeighmentTicketDto = {
      id: crypto.randomUUID(),
      ticketNumber,
      companyId: dto.companyId,
      tripId: dto.tripId,
      vehicleNumber: dto.vehicleNumber.toUpperCase(),
      mode: WeighbridgeMode.MANUAL,
      measurementBasis: basis,
      netWeightMt: Number(netWeightMt.toFixed(2)),
      manualUom: uomUpper,
      manualQuantity: dto.manualQuantity,
      manualApprovedBy: dto.manualApprovedBy,
      manualReason: dto.manualReason,
      weighbridgeOperatorName: user?.name || dto.manualApprovedBy,
      ticketTimestamp: new Date().toISOString(),
      isManualReading: true
    };

    this.tickets.set(ticket.id, ticket);

    await this.vehiclesService.updateTripWeighment(dto.tripId, {
      netWeightMt: ticket.netWeightMt,
      weighmentTicketId: ticket.id,
      measurementMode: WeighbridgeMode.MANUAL,
      status: TripStatus.QUANTITY_VERIFIED
    });

    await this.auditService.logEvent({
      userId: user?.id,
      username: user?.name || dto.manualApprovedBy,
      action: AuditAction.CREATE,
      entityType: 'MANUAL_QUANTITY_DECLARATION',
      entityId: ticket.id,
      details: {
        ticketNumber,
        declaredQty: dto.manualQuantity,
        declaredUom: uomUpper,
        calculatedMt: ticket.netWeightMt,
        approvedBy: dto.manualApprovedBy
      }
    });

    return ticket;
  }

  async getTicketById(id: string): Promise<WeighmentTicketDto> {
    const t = this.tickets.get(id);
    if (!t) throw new NotFoundException('Weighment ticket not found');
    return t;
  }

  async getTickets(companyId: string, tripId?: string): Promise<WeighmentTicketDto[]> {
    let list = Array.from(this.tickets.values()).filter(t => t.companyId === companyId);
    if (tripId) {
      list = list.filter(t => t.tripId === tripId);
    }
    return list.sort((a, b) => new Date(b.ticketTimestamp).getTime() - new Date(a.ticketTimestamp).getTime());
  }
}
