import { Module } from '@nestjs/common';
import { InspectService } from './inspect.service';

@Module({
  providers: [InspectService],
})
export class InspectModule {}
