import { Controller } from "@nestjs/common";
import { EventPattern, Payload } from "@nestjs/microservices";

export interface NotificationPayload {
    alertId: string;
    userId: string;
    symbol: string;
    targetPrice: number;
    currentPrice: number;
    condition: string;
}

@Controller()
export class AppController {
    @EventPattern('send-notification') 
    async handleNotification(@Payload() payload: NotificationPayload) { 
        // TODO for sending emails here.
    }
}