import { AlertService } from './alert.service';
import { Alert } from './entity/alert.entity';
export declare class CreateAlertDto {
    symbol: string;
    targetPrice: number;
    condition: string;
    userId: string;
}
export declare class AlertController {
    private readonly alertService;
    private readonly logger;
    constructor(alertService: AlertService);
    createAlert(createAlertDto: CreateAlertDto): Promise<Alert>;
}
