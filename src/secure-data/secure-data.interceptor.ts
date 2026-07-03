import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class SecureDataInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const startTime = process.hrtime();

    return next.handle().pipe(
      map((data: unknown) => {
        const endTime = process.hrtime(startTime);
        const durationMs = Number(
          (endTime[0] * 1000 + endTime[1] / 1e6).toFixed(2),
        );

        console.log(
          `[SecureDataInterceptor] Request execution time: ${durationMs}ms`,
        );

        return {
          success: true,
          data,
          durationMs,
        };
      }),
    );
  }
}
