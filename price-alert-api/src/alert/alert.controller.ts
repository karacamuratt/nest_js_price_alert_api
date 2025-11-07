import { Controller, Post, Body, HttpCode, HttpStatus, UsePipes, ValidationPipe, Logger } from '@nestjs/common';
import { AlertService } from './alert.service';
import { Alert } from './entity/alert.entity';
import { IsIn, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAlertDto {
    @IsString()
    @IsNotEmpty()
    symbol: string;

    @Type(() => Number)
    @IsNumber()
    @Min(0.01)
    targetPrice: number; 

    @IsString()
    @IsIn(['GREATER_THAN', 'LESS_THAN'])
    condition: string; 

    @IsString()
    @IsNotEmpty()
    userId: string; 
}

@Controller('alerts')
export class AlertController {
    private readonly logger = new Logger(AlertController.name);

    constructor(private readonly alertService: AlertService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @UsePipes(new ValidationPipe({ transform: true }))
    async createAlert(@Body() createAlertDto: CreateAlertDto): Promise<Alert> {
        const alertData: Partial<Alert> = {
            userId: createAlertDto.userId || 'mock-user-123', 
            symbol: createAlertDto.symbol,
            targetPrice: createAlertDto.targetPrice,
            condition: createAlertDto.condition,
            isTriggered: false,
        };
        
        this.logger.log(`Attempting to save new alert: ${JSON.stringify(alertData)}`);
        return this.alertService.createAlert(alertData);
    }
}
