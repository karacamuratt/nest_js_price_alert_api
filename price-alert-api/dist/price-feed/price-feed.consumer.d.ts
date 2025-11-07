import { PriceFeedGateway } from './price-feed.gateway';
export declare class PriceFeedConsumer {
    private readonly priceFeedGateway;
    private readonly logger;
    constructor(priceFeedGateway: PriceFeedGateway);
    handlePriceUpdate(data: {
        price: number;
        symbol: string;
        timestamp: string;
    }): void;
}
