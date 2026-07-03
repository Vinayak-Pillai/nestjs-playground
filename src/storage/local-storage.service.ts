import { Injectable } from '@nestjs/common';
import { StorageStrategy } from './storage.strategy';

@Injectable()
export class LocalStorageService implements StorageStrategy {
  readonly name = 'local';

  async upload(file: any): Promise<string> {
    const promise: Promise<string> = new Promise((resolve) => {
      return resolve(`Local Storage ${file} url`);
    });

    const result = await promise;
    return result;
  }
}
