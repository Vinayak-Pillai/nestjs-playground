import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { SecureDataController } from './secure-data.controller';
import { SecureDataGuard } from './secure-data.guards';
import { SecureDataMiddleware } from './secure-data.middleware';

@Module({
  providers: [SecureDataGuard],
  controllers: [SecureDataController],
})
export class SecureDataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SecureDataMiddleware).forRoutes(SecureDataController);
  }
}
