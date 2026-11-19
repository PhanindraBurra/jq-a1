import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { WeighbridgeService } from './weighbridge.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { CreateWeighmentDto, CreateExternalSlipDto, CreateManualQuantityDto, UpdateVehicleSettingsDto } from './dto/weighbridge.dto';

@Controller('weighbridge')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WeighbridgeController {
  constructor(private readonly weighbridgeService: WeighbridgeService) {}

  @Get('settings')
  @RequirePermissions('view:company')
  getSettings(@Query('companyId') companyId: string) {
    return this.weighbridgeService.getSettings(companyId);
  }

  @Put('settings')
  @RequirePermissions('manage:company')
  updateSettings(@Body() dto: UpdateVehicleSettingsDto, @Request() req: any) {
    return this.weighbridgeService.updateSettings(dto, req.user);
  }

  @Post('weighment')
  @RequirePermissions('manage:inventory')
  recordOnSiteWeighment(@Body() dto: CreateWeighmentDto, @Request() req: any) {
    return this.weighbridgeService.recordOnSiteWeighment(dto, req.user);
  }

  @Post('external-slip')
  @RequirePermissions('manage:inventory')
  recordExternalSlip(@Body() dto: CreateExternalSlipDto, @Request() req: any) {
    return this.weighbridgeService.recordExternalSlip(dto, req.user);
  }

  @Post('manual-quantity')
  @RequirePermissions('manage:inventory')
  recordManualQuantity(@Body() dto: CreateManualQuantityDto, @Request() req: any) {
    return this.weighbridgeService.recordManualQuantity(dto, req.user);
  }

  @Get('tickets')
  @RequirePermissions('view:inventory')
  getTickets(@Query('companyId') companyId: string, @Query('tripId') tripId?: string) {
    return this.weighbridgeService.getTickets(companyId, tripId);
  }

  @Get('tickets/:id')
  @RequirePermissions('view:inventory')
  getTicketById(@Param('id') id: string) {
    return this.weighbridgeService.getTicketById(id);
  }
}
