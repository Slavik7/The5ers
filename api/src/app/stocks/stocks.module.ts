import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';
import { StocksService } from './stocks.service';
import { StocksController } from './stocks.controller';

@Module({
  imports: [
    HttpModule,
    CacheModule.register(), // optional: { ttl: 3600000 } for 1h default
  ],
  controllers: [StocksController],
  providers: [StocksService],
})
export class StocksModule {}
