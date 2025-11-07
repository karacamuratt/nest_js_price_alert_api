import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PriceFeedConsumer } from './price-feed/price-feed.consumer';
import { PriceFeedModule } from './price-feed/price-feed.module';
import { PriceCheckScheduler } from './price-check.scheduler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertModule } from './alert/alert.module';
import { Alert } from './alert/entity/alert.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [Alert],
        autoLoadEntities: true, 
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    // 2. Microservice Client Config (RabbitMQ)
    ClientsModule.register([
      {
        name: 'PRICE_CHECKER_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://guest:guest@localhost:5672'],
          queue: 'price_check_queue',
          queueOptions: { durable: false },
        },
      },
    ]),
    ScheduleModule.forRoot(),
    AlertModule,
    PriceFeedModule,
  ],
  controllers: [],
  providers: [PriceCheckScheduler, PriceFeedConsumer],
})
export class AppModule {}