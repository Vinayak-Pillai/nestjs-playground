import { Module } from '@nestjs/common';
import { AzureStorageService } from './azure-storage.service';
import { S3StorageService } from './s3-storage.service';
import { LocalStorageService } from './local-storage.service';
import { STORAGE_STRATEGY_LIST } from 'src/utils/constants';

@Module({
  providers: [
    AzureStorageService,
    S3StorageService,
    LocalStorageService,
    {
      provide: STORAGE_STRATEGY_LIST,
      useFactory: (
        azure: AzureStorageService,
        s3: S3StorageService,
        local: LocalStorageService,
      ) => {
        return [azure, s3, local];
      },
    },
  ],
})
export class StorageModule {}
