import { IsArray, IsString } from 'class-validator';

export class SecureDataQueryDto {
  @IsArray({ message: 'fields must be an array' })
  @IsString({ each: true, message: 'each item in fields must be a string' })
  fields: string[];
}
