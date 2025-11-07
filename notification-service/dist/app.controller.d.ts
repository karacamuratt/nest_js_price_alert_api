export interface NotificationPayload {
    alertId: string;
    userId: string;
    symbol: string;
    targetPrice: number;
    currentPrice: number;
    condition: string;
}
export declare class AppController {
    handleNotification(payload: NotificationPayload): Promise<void>;
}
