import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private static BASE_PRICE: number = 63000;
  private static MAX_FLUCTUATION: number = 500;

  getSimulatedPrice(): number {
    const fluctuation = (Math.random() - 0.5) * AppService.MAX_FLUCTUATION;
    const currentPrice = AppService.BASE_PRICE + fluctuation;
    return parseFloat(currentPrice.toFixed(2));
  }
}
