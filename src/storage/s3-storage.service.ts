import { Injectable } from '@nestjs/common';
import { StorageStrategy } from './storage.strategy';

@Injectable()
export class S3StorageService implements StorageStrategy {
  readonly name = 's3';

  async upload(file: any): Promise<string> {
    const promise: Promise<string> = new Promise((resolve) => {
      return resolve(`S3 ${file} url`);
    });

    const result = await promise;
    return result;
  }
}
