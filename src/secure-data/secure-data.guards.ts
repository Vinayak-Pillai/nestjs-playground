import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class SecureDataGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request: Request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key is missing in the headers');
    }

    const userPayload = {
      userId: 42,
      role: 'admin',
      scope: 'read:secure-data',
    };
    request['userPayload'] = btoa(JSON.stringify(userPayload));

    return true;
  }
}
