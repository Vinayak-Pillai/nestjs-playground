import { Inject } from '@nestjs/common';
import { StorageStrategy } from 'src/storage/storage.strategy';
import { STORAGE_STRATEGY_LIST } from 'src/utils/constants';

export class FileUploadService {
  constructor(
    @Inject(STORAGE_STRATEGY_LIST) private storageStrategies: StorageStrategy[],
  ) {}

  async executeUploadFile(
    file: any,
    targetStrategy: 'azure' | 's3' | 'local',
  ): Promise<string> {
    const strategy = this.storageStrategies.find(
      (s) => s.constructor.name.toLowerCase() === targetStrategy,
    );

    if (!strategy) {
      throw new Error(
        `Strategy specified is not in the list of available strategies`,
      );
    }

    return await strategy.upload(file);
  }
}
