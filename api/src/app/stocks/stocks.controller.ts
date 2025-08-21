import { Controller, Get, Query, Param } from '@nestjs/common';
import { StocksService, StockListResponse } from './stocks.service';
import { QuoteDTO } from '@the5ers/shared-types';

@Controller('stocks')
export class StocksController {
  constructor(private readonly svc: StocksService) {}

  // GET /api/stocks/list?tradable=true&q=app&exchange=NASDAQ&limit=50&offset=0
  @Get('list')
  list(
    @Query('exchanges') exchangesCsv?: string, // e.g. "NASDAQ,NYSE"
    @Query('exchange') exchangeSingle?: string, // fallback single
    @Query('q') q?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string
  ) {
    const exchanges = (
      exchangesCsv
        ? exchangesCsv
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : exchangeSingle
        ? [exchangeSingle]
        : []
    ) as string[];

    return this.svc.list({
      exchanges,
      q,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
      tradable: true,
    });
  }
  // GET /api/stocks/quote/AAPL
  @Get('quote/:symbol')
  getQuote(@Param('symbol') symbol: string): Promise<QuoteDTO> {
    return this.svc.getQuote(symbol);
  }
}
