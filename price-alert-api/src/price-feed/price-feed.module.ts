import { Module } from '@nestjs/common';
import { PriceFeedGateway } from './price-feed.gateway';
import { PriceFeedConsumer } from './price-feed.consumer';

@Module({
  controllers: [PriceFeedConsumer],
  providers: [PriceFeedGateway],
  exports: [PriceFeedGateway],
})

export class PriceFeedModule {}
