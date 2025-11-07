import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';

const logger = new Logger('NotificationService');

async function bootstrap() {
  const app = await NestFactory.create(AppModule); 
  const configService = app.get(ConfigService);

  const rmqUrl = configService.get<string>('RMQ_URL');
  const rmqQueue = configService.get<string>('RMQ_QUEUE');

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [rmqUrl!],
      queue: rmqQueue,
      queueOptions: { durable: false },
      noAck: true,
    },
  });

  await app.startAllMicroservices(); 
  
  logger.log(`👂 Notification Microservice is listening on queue: ${rmqQueue}`);
}
bootstrap();
