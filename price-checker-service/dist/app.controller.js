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
var AppController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const microservices_1 = require("@nestjs/microservices");
const microservices_2 = require("@nestjs/microservices");
let AppController = AppController_1 = class AppController {
    appService;
    mainApiProxy;
    notificationClient;
    logger = new common_1.Logger(AppController_1.name);
    constructor(appService, mainApiProxy, notificationClient) {
        this.appService = appService;
        this.mainApiProxy = mainApiProxy;
        this.notificationClient = notificationClient;
    }
    async handlePriceCheck(payload) {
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
    checkAndTriggerAlerts(currentPrice, symbol, alerts) {
        const triggeredAlerts = [];
        alerts.forEach(alert => {
            if (alert.symbol !== symbol)
                return;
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
};
exports.AppController = AppController;
__decorate([
    (0, microservices_1.EventPattern)('check-prices'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "handlePriceCheck", null);
exports.AppController = AppController = AppController_1 = __decorate([
    (0, common_1.Controller)(),
    __param(1, (0, common_1.Inject)('MAIN_API_SERVICE')),
    __param(2, (0, common_1.Inject)('NOTIFICATION_SERVICE')),
    __metadata("design:paramtypes", [app_service_1.AppService,
        microservices_2.ClientProxy,
        microservices_2.ClientProxy])
], AppController);
//# sourceMappingURL=app.controller.js.map