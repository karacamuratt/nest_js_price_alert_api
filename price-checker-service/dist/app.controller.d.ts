import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';
interface Alert {
    id: string;
    userId: string;
    symbol: string;
    targetPrice: number;
    condition: string;
}
interface PriceCheckPayload {
    timestamp: string;
    alerts: Alert[];
}
export declare class AppController {
    private readonly appService;
    private readonly mainApiProxy;
    private readonly notificationClient;
    private readonly logger;
    constructor(appService: AppService, mainApiProxy: ClientProxy, notificationClient: ClientProxy);
    handlePriceCheck(payload: PriceCheckPayload): Promise<void>;
    private checkAndTriggerAlerts;
}
export {};
