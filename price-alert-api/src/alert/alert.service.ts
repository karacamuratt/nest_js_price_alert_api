import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alert } from './entity/alert.entity';

@Injectable()
export class AlertService {
  private readonly logger = new Logger(AlertService.name);

  constructor(
    @InjectRepository(Alert)
    private readonly alertRepository: Repository<Alert>,
  ) {}

  /**
   * Saves a new price alert to the database.
   * @param alertData The data required to create a new alert.
   * @returns The newly created Alert entity.
   */
  async createAlert(alertData: Partial<Alert>): Promise<Alert> {
    const newAlert = this.alertRepository.create(alertData);
    const savedAlert = await this.alertRepository.save(newAlert);
    this.logger.log(`New Alert saved for User ${savedAlert.userId}: ${savedAlert.symbol} @ ${savedAlert.targetPrice}`);
    return savedAlert;
  }

  /**
   * Retrieves all active (not triggered) alerts from the database.
   * This method will be used by the scheduler to feed data to the Price Checker Microservice.
   */
  async getActiveAlerts(): Promise<Alert[]> {
    return this.alertRepository.find({
      where: { isTriggered: false },
      order: { symbol: 'ASC' },
    });
  }
  
  /**
   * Marks an alert as triggered (Placeholder for the next step).
   */
  async markAsTriggered(alertId: string): Promise<void> {
    await this.alertRepository.update(alertId, { isTriggered: true });
    this.logger.warn(`Alert ${alertId} marked as triggered.`);
  }
}