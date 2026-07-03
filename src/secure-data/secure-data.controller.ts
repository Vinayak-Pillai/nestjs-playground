import {
  Controller,
  Get,
  Query,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { SecureDataGuard } from './secure-data.guards';
import { SecureDataInterceptor } from './secure-data.interceptor';
import { SecureDataExceptionFilter } from './secure-data.filter';
import { SecureDataQueryDto } from './dto/secure-data-query.dto';
import { SecureDataPipe } from './secure-data.pipe';

@UseInterceptors(SecureDataInterceptor)
@UseFilters(SecureDataExceptionFilter)
@Controller('secure-data')
export class SecureDataController {
  @Get()
  @UseGuards(SecureDataGuard)
  handleSecureData(@Query(SecureDataPipe) query: SecureDataQueryDto) {
    const mockData = [
      {
        id: '1',
        name: 'Secure Database Service',
        status: 'active',
        encrypted: true,
      },
      {
        id: '2',
        name: 'API Gateway Metrics',
        status: 'idle',
        encrypted: false,
      },
      {
        id: '3',
        name: 'Auth Firewall Engine',
        status: 'active',
        encrypted: true,
      },
    ];

    const { fields } = query;

    if (!fields || fields.length === 0) {
      return mockData;
    }

    return mockData.map((item) => {
      const filteredItem: any = {};
      fields.forEach((field) => {
        if (field in item) {
          filteredItem[field] = item[field as keyof typeof item];
        }
      });
      return filteredItem;
    });
  }
}
