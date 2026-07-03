import { Injectable } from '@nestjs/common';
import { StorageStrategy } from './storage.strategy';

@Injectable()
export class AzureStorageService implements StorageStrategy {
  readonly name = 'azure';

  async upload(file: any): Promise<string> {
    const promise: Promise<string> = new Promise((resolve) => {
      return resolve(`Azure Storage ${file} url`);
    });

    const result = await promise;
    return result;
  }
}
