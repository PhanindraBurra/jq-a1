import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { AuditModule } from './modules/audit/audit.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    AuditModule,
    AuthModule,
    HealthModule
  ]
})
export class AppModule {}
