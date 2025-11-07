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
var PriceFeedGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceFeedGateway = void 0;
const common_1 = require("@nestjs/common");
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
let PriceFeedGateway = PriceFeedGateway_1 = class PriceFeedGateway {
    server;
    logger = new common_1.Logger(PriceFeedGateway_1.name);
    handleConnection(client) {
        this.logger.log(`Client Connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client Disconnected: ${client.id}`);
    }
    broadcastPriceUpdate(data) {
        this.logger.log(`Broadcasting Price: ${data.symbol} -> $${data.price}`);
        this.server.emit('price_update', data);
    }
};
exports.PriceFeedGateway = PriceFeedGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], PriceFeedGateway.prototype, "server", void 0);
exports.PriceFeedGateway = PriceFeedGateway = PriceFeedGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
    })
], PriceFeedGateway);
//# sourceMappingURL=price-feed.gateway.js.map