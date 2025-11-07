import { Controller, Get, Logger, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { EventPattern, Payload } from '@nestjs/microservices';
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

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);
  
  constructor(
    private readonly appService: AppService,
    @Inject('MAIN_API_SERVICE') private readonly mainApiProxy: ClientProxy,
    @Inject('NOTIFICATION_SERVICE') private readonly notificationClient: ClientProxy,
  ) {}

  @EventPattern('check-prices')
  async handlePriceCheck(@Payload() payload: PriceCheckPayload) {
    this.logger.log(`>> PRICE CHECK PROCESS STARTED: ${payload.timestamp}`);
    this.logger.log(`>> Received ${payload.alerts.length} active alerts to check.`);

    const currentPrice = this.appService.getSimulatedPrice();
    const symbol = 'X';

    this.logger.log(`>> Current ${symbol} Price: $${currentPrice.toFixed(2)}`);

    this.mainApiProxy.emit('price-updated', { 
        price: currentPrice, 
        symbol: symbol,
        timestamp: new Date().toISOString()
    }).subscribe();

    this.logger.log(`<< New price is sent back to the main app for broadcasting. >>`);
    this.checkAndTriggerAlerts(currentPrice, symbol, payload.alerts);
  }

  private checkAndTriggerAlerts(currentPrice: number, symbol: string, alerts: Alert[]) {
    const triggeredAlerts: Alert[] = [];

    alerts.forEach(alert => {
      if (alert.symbol !== symbol) return;

      let shouldTrigger = false;

      if (alert.condition === 'GREATER_THAN' && currentPrice >= alert.targetPrice) {
        shouldTrigger = true;
      }
      
      else if (alert.condition === 'LESS_THAN' && currentPrice <= alert.targetPrice) {
        shouldTrigger = true;
      }

      if (shouldTrigger) {
        triggeredAlerts.push(alert);
        this.logger.warn(`!!! ALERT TRIGGERED: User ${alert.userId} for ${alert.symbol} @ $${alert.targetPrice} (${alert.condition})`);
      
        this.notificationClient.emit('send-notification', {
            alertId: alert.id,
            userId: alert.userId,
            symbol: alert.symbol,
            targetPrice: alert.targetPrice,
            currentPrice: currentPrice,
            condition: alert.condition,
        }).subscribe({
            error: (err) => this.logger.error('Error sending notification message:', err)
        });
        
        this.logger.log(`[Notification Sent] Alarm ${alert.id} sent to notification_queue.`);
      }
    });

    if (triggeredAlerts.length > 0) {
      this.logger.log(`[Notification] ${triggeredAlerts.length} alarms are ready to be sent to Notification Service.`);
    }
  }
}
