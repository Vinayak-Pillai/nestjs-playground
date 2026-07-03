import { Module } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileUploadController } from './file-upload.controller';
import { StorageModule } from 'src/storage/storage.module';

@Module({
  providers: [FileUploadService],
  controllers: [FileUploadController],
  imports: [StorageModule],
})
export class FileUploadModule {}
