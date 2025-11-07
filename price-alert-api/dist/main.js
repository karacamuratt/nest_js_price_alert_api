"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    await app.listen(3000);
    console.log('🌐 HTTP Server & WebSocket (Socket.IO) listening on port 3000');
    const microservice = app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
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
//# sourceMappingURL=main.js.map