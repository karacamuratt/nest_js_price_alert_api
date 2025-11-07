import { Repository } from 'typeorm';
import { Alert } from './entity/alert.entity';
export declare class AlertService {
    private readonly alertRepository;
    private readonly logger;
    constructor(alertRepository: Repository<Alert>);
    createAlert(alertData: Partial<Alert>): Promise<Alert>;
    getActiveAlerts(): Promise<Alert[]>;
    markAsTriggered(alertId: string): Promise<void>;
}
