import { Controller, Get } from '@nestjs/common';
import { TenantContextService } from './tenant-context.service';

@Controller('tenant')
export class TenantContextController {
  constructor(private readonly tenantContextService: TenantContextService) {}

  @Get()
  getTenantId(): string {
    return this.tenantContextService.getTenantId();
  }
}
