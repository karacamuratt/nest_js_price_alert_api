import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://guest:guest@localhost:5672'],
      queue: 'price_check_queue',
      queueOptions: { durable: false },
      noAck: true, // Manual confirmation
    },
  });
  await app.listen();
  console.log('💰 Price Checker Microservice (price_check_queue) is running...');
}

bootstrap();
