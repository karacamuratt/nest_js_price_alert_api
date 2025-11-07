import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(3000);
  console.log('🌐 HTTP Server & WebSocket (Socket.IO) listening on port 3000');

  const microservice = app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://guest:guest@localhost:5672'],
      queue: 'price_feed_queue',
      queueOptions: { durable: false },
      noAck: true,
    },
  });

  await microservice.listen();
  console.log('👂 RabbitMQ Consumer (price_feed_queue) starts listening...');
}

bootstrap();
