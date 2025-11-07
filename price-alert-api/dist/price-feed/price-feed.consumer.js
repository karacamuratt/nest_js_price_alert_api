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
var PriceFeedConsumer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceFeedConsumer = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const price_feed_gateway_1 = require("./price-feed.gateway");
let PriceFeedConsumer = PriceFeedConsumer_1 = class PriceFeedConsumer {
    priceFeedGateway;
    logger = new common_1.Logger(PriceFeedConsumer_1.name);
    constructor(priceFeedGateway) {
        this.priceFeedGateway = priceFeedGateway;
    }
    handlePriceUpdate(data) {
        this.logger.log(`<<< New price has been received from Microservice : ${data.symbol} $${data.price}`);
        this.priceFeedGateway.broadcastPriceUpdate(data);
    }
};
exports.PriceFeedConsumer = PriceFeedConsumer;
__decorate([
    (0, microservices_1.EventPattern)('price-updated'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PriceFeedConsumer.prototype, "handlePriceUpdate", null);
exports.PriceFeedConsumer = PriceFeedConsumer = PriceFeedConsumer_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [price_feed_gateway_1.PriceFeedGateway])
], PriceFeedConsumer);
//# sourceMappingURL=price-feed.consumer.js.map