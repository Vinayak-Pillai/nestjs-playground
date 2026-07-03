import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class SecureDataMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    req['x-request-correlation-id'] = randomUUID();

    return next();
  }
}
