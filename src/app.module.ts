import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FileUploadModule } from './file-upload/file-upload.module';
import { InspectModule } from './inspect/inspect.module';
import { UsersModule } from './users/users.module';
import { SecureDataModule } from './secure-data/secure-data.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 3306),
        username: configService.get<string>('DB_USERNAME', 'root'),
        password: configService.get<string>('DB_PASSWORD', 'password'),
        database: configService.get<string>('DB_DATABASE', 'nestjs_playground'),
        autoLoadEntities: true,
        synchronize:
          configService.get<string>('NODE_ENV') !== 'production' &&
          configService.get<string>('DB_SYNCHRONIZE') === 'true',
        logging: configService.get<boolean>('DB_LOGGING', false),
      }),
    }),
    FileUploadModule,
    InspectModule,
    UsersModule,
    SecureDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
