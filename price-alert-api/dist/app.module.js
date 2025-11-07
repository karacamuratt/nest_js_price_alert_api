"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const microservices_1 = require("@nestjs/microservices");
const price_feed_consumer_1 = require("./price-feed/price-feed.consumer");
const price_feed_module_1 = require("./price-feed/price-feed.module");
const price_check_scheduler_1 = require("./price-check.scheduler");
const typeorm_1 = require("@nestjs/typeorm");
const alert_module_1 = require("./alert/alert.module");
const alert_entity_1 = require("./alert/entity/alert.entity");
const config_1 = require("@nestjs/config");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DB_HOST'),
                    port: configService.get('DB_PORT'),
                    username: configService.get('DB_USERNAME'),
                    password: configService.get('DB_PASSWORD'),
                    database: configService.get('DB_DATABASE'),
                    entities: [alert_entity_1.Alert],
                    autoLoadEntities: true,
                    synchronize: true,
                }),
                inject: [config_1.ConfigService],
            }),
            microservices_1.ClientsModule.register([
                {
                    name: 'PRICE_CHECKER_SERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://guest:guest@localhost:5672'],
                        queue: 'price_check_queue',
                        queueOptions: { durable: false },
                    },
                },
            ]),
            schedule_1.ScheduleModule.forRoot(),
            alert_module_1.AlertModule,
            price_feed_module_1.PriceFeedModule,
        ],
        controllers: [],
        providers: [price_check_scheduler_1.PriceCheckScheduler, price_feed_consumer_1.PriceFeedConsumer],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map