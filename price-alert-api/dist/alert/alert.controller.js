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
var AlertController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertController = exports.CreateAlertDto = void 0;
const common_1 = require("@nestjs/common");
const alert_service_1 = require("./alert.service");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CreateAlertDto {
    symbol;
    targetPrice;
    condition;
    userId;
}
exports.CreateAlertDto = CreateAlertDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAlertDto.prototype, "symbol", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CreateAlertDto.prototype, "targetPrice", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['GREATER_THAN', 'LESS_THAN']),
    __metadata("design:type", String)
], CreateAlertDto.prototype, "condition", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAlertDto.prototype, "userId", void 0);
let AlertController = AlertController_1 = class AlertController {
    alertService;
    logger = new common_1.Logger(AlertController_1.name);
    constructor(alertService) {
        this.alertService = alertService;
    }
    async createAlert(createAlertDto) {
        const alertData = {
            userId: createAlertDto.userId || 'mock-user-123',
            symbol: createAlertDto.symbol,
            targetPrice: createAlertDto.targetPrice,
            condition: createAlertDto.condition,
            isTriggered: false,
        };
        this.logger.log(`Attempting to save new alert: ${JSON.stringify(alertData)}`);
        return this.alertService.createAlert(alertData);
    }
};
exports.AlertController = AlertController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAlertDto]),
    __metadata("design:returntype", Promise)
], AlertController.prototype, "createAlert", null);
exports.AlertController = AlertController = AlertController_1 = __decorate([
    (0, common_1.Controller)('alerts'),
    __metadata("design:paramtypes", [alert_service_1.AlertService])
], AlertController);
//# sourceMappingURL=alert.controller.js.map