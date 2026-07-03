import {
  ArgumentMetadata,
  Injectable,
  PipeTransform,
  BadRequestException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
export class SecureDataPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata) {
    if (metadata.type !== 'query') {
      return value;
    }

    const query = value ? { ...value } : {};

    // Transform fields comma-separated string parameter to array
    if (typeof query.fields === 'string') {
      query.fields = query.fields
        .split(',')
        .map((f: string) => f.trim())
        .filter((f: string) => f.length > 0);
    } else if (!query.fields) {
      query.fields = [];
    }

    if (metadata.metatype) {
      const object = plainToInstance(metadata.metatype, query);
      const errors = await validate(object);
      if (errors.length > 0) {
        const errorMessages = errors
          .map((err) => Object.values(err.constraints || {}))
          .reduce((acc, val) => acc.concat(val), []);
        throw new BadRequestException(errorMessages);
      }
      return object;
    }

    return query;
  }
}
