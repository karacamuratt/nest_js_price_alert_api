"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PriceCheckScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceCheckScheduler = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const microservices_1 = require("@nestjs/microservices");
const alert_service_1 = require("./alert/alert.service");
let PriceCheckScheduler = PriceCheckScheduler_1 = class PriceCheckScheduler {
    priceClient;
    alertService;
    logger = new common_1.Logger(PriceCheckScheduler_1.name);
    constructor(priceClient, alertService) {
        this.priceClient = priceClient;
        this.alertService = alertService;
    }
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
};
exports.PriceCheckScheduler = PriceCheckScheduler;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_10_SECONDS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PriceCheckScheduler.prototype, "handleCron", null);
exports.PriceCheckScheduler = PriceCheckScheduler = PriceCheckScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('PRICE_CHECKER_SERVICE')),
    __metadata("design:paramtypes", [microservices_1.ClientProxy,
        alert_service_1.AlertService])
], PriceCheckScheduler);
//# sourceMappingURL=price-check.scheduler.js.map