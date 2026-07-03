import { Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { type Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class TenantContextService {
  constructor(@Inject(REQUEST) private request: Request) {}

  getTenantId(): string {
    const tenantId = String(
      this.request.headers['x-tenant-id'] || 'No tenant id',
    );
    return tenantId;
  }
}
