import { Injectable, Logger, Inject } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ClientProxy } from '@nestjs/microservices';
import { AlertService } from './alert/alert.service';

@Injectable()
export class PriceCheckScheduler {
  private readonly logger = new Logger(PriceCheckScheduler.name);

  constructor(
    @Inject('PRICE_CHECKER_SERVICE') private readonly priceClient: ClientProxy,
    private readonly alertService: AlertService,
  ) {}

  @Cron(CronExpression.EVERY_10_SECONDS)
  handleCron() {
    this.logger.log('--- CRON: Price check is triggered (10s) ---');
    this.alertService.getActiveAlerts()
      .then(activeAlerts => {
        const payload = {
          timestamp: new Date().toISOString(),
          alerts: activeAlerts,
        };

        this.priceClient.emit('check-prices', payload).subscribe({
            next: () => {
                this.logger.log(`The message has been left to PRICE_CHECK_QUEUE successfully. Active Alerts count: ${activeAlerts.length}`);
            },
            error: (err) => {
                this.logger.error('Error sending message to price checker:', err);
            }
        });

      })
      .catch(error => {
        this.logger.error('Error fetching active alerts:', error);
      });
  }
}