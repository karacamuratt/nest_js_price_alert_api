import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MainApiClientModule } from './main-api-client/main-api-client.module';
import { NotificationClientModule } from './notification-api-client/notification-api-client.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '.env',
    }),
    MainApiClientModule,
    NotificationClientModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
