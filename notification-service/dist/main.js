"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
const config_1 = require("@nestjs/config");
const common_1 = require("@nestjs/common");
const logger = new common_1.Logger('NotificationService');
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const rmqUrl = configService.get('RMQ_URL');
    const rmqQueue = configService.get('RMQ_QUEUE');
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [rmqUrl],
            queue: rmqQueue,
            queueOptions: { durable: false },
            noAck: true,
        },
    });
    await app.startAllMicroservices();
    logger.log(`👂 Notification Microservice is listening on queue: ${rmqQueue}`);
}
bootstrap();
//# sourceMappingURL=main.js.map