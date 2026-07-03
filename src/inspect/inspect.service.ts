import { Injectable, OnModuleInit } from '@nestjs/common';
import { FileUploadController } from 'src/file-upload/file-upload.controller';
import { FileUploadService } from 'src/file-upload/file-upload.service';

@Injectable()
export class InspectService implements OnModuleInit {
  onModuleInit() {
    console.log(`\n===== Inspecting Dependency Injection =====`);

    const targets = [
      { name: 'FileUploadController', target: FileUploadController },
      { name: 'FileUploadService', target: FileUploadService },
    ];

    for (const { name, target } of targets) {
      console.log(`\nTarget: ${name}`);

      const keys = Reflect.getMetadataKeys(target);
      console.log(`Metadata keys:`, keys);

      const paramTypes: unknown = Reflect.getMetadata(
        'design:paramtypes',
        target,
      );
      console.log(`Param types:`, paramTypes);

      const selfParamTypes: unknown = Reflect.getMetadata(
        'self:paramtypes',
        target,
      );
      console.log(`Self param types:`, selfParamTypes);

      //   // Print design:paramtypes
      //   const paramTypes = Reflect.getMetadata('design:paramtypes', target);
      //   if (paramTypes) {
      //     console.log(
      //       `- design:paramtypes (constructor parameter types):`,
      //       paramTypes.map((t: any) => t?.name || typeof t),
      //     );
      //   } else {
      //     console.log(`- design:paramtypes: not found`);
      //   }

      //   // Print self:paramtypes (NestJS specific metadata for parameter decorators)
      //   const selfParamTypes = Reflect.getMetadata('self:paramtypes', target);
      //   if (selfParamTypes) {
      //     console.log(
      //       `- self:paramtypes (NestJS custom parameter metadata):`,
      //       selfParamTypes,
      //     );
      //   } else {
      //     console.log(`- self:paramtypes: not found`);
      //   }

      //   // Print any other keys
      //   for (const key of keys) {
      //     if (key !== 'design:paramtypes' && key !== 'self:paramtypes') {
      //       console.log(`- ${key}:`, Reflect.getMetadata(key, target));
      //     }
      //   }
    }
    console.log(`===========================================\n`);
  }
}
