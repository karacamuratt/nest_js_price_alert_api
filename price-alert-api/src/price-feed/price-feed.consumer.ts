import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { PriceFeedGateway } from './price-feed.gateway';

@Controller()
export class PriceFeedConsumer {
  private readonly logger = new Logger(PriceFeedConsumer.name);

  constructor(private readonly priceFeedGateway: PriceFeedGateway) {}

  @EventPattern('price-updated')
  handlePriceUpdate(@Payload() data: { price: number, symbol: string, timestamp: string }) {
    this.logger.log(`<<< New price has been received from Microservice : ${data.symbol} $${data.price}`);
    
    this.priceFeedGateway.broadcastPriceUpdate(data);
  }
}
