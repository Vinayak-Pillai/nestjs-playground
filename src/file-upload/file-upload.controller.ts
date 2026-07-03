import { Body, Controller, Post } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';

@Controller({ path: 'file-upload' })
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}

  @Post()
  async handleFileUpload(
    @Body() body: { file: string; targetStrategy: 'azure' | 's3' | 'local' },
  ) {
    console.log({ body });
    return this.fileUploadService.executeUploadFile(
      body.file,
      body.targetStrategy,
    );
  }
}
