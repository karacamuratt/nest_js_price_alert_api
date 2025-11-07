"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: ['amqp://guest:guest@localhost:5672'],
            queue: 'price_check_queue',
            queueOptions: { durable: false },
            noAck: true,
        },
    });
    await app.listen();
    console.log('💰 Price Checker Microservice (price_check_queue) is running...');
}
bootstrap();
//# sourceMappingURL=main.js.map