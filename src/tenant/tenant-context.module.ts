import { Module } from '@nestjs/common';
import { TenantContextService } from './tenant-context.service';
import { TenantContextController } from './tenant-context.controller';

@Module({
  controllers: [TenantContextController],
  providers: [TenantContextService],
})
export class TenantContextModule {}
