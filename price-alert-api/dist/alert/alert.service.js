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
var AlertService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const alert_entity_1 = require("./entity/alert.entity");
let AlertService = AlertService_1 = class AlertService {
    alertRepository;
    logger = new common_1.Logger(AlertService_1.name);
    constructor(alertRepository) {
        this.alertRepository = alertRepository;
    }
    async createAlert(alertData) {
        const newAlert = this.alertRepository.create(alertData);
        const savedAlert = await this.alertRepository.save(newAlert);
        this.logger.log(`New Alert saved for User ${savedAlert.userId}: ${savedAlert.symbol} @ ${savedAlert.targetPrice}`);
        return savedAlert;
    }
    async getActiveAlerts() {
        return this.alertRepository.find({
            where: { isTriggered: false },
            order: { symbol: 'ASC' },
        });
    }
    async markAsTriggered(alertId) {
        await this.alertRepository.update(alertId, { isTriggered: true });
        this.logger.warn(`Alert ${alertId} marked as triggered.`);
    }
};
exports.AlertService = AlertService;
exports.AlertService = AlertService = AlertService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(alert_entity_1.Alert)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AlertService);
//# sourceMappingURL=alert.service.js.map