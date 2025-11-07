import { ClientProxy } from '@nestjs/microservices';
import { AlertService } from './alert/alert.service';
export declare class PriceCheckScheduler {
    private readonly priceClient;
    private readonly alertService;
    private readonly logger;
    constructor(priceClient: ClientProxy, alertService: AlertService);
    handleCron(): void;
}
