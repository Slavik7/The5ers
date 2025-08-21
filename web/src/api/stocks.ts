import { http } from '../lib/http';
import { QuoteDTO } from '@the5ers/shared-types';
export type StockDirItem = {
  symbol: string;
  name: string;
  exchange?: string;
  price?: number;
};
export type StockListRes = { total: number; items: StockDirItem[] };

export const stocksApi = {
  list: (params: {
    q?: string;
    exchanges?: string[];
    tradable?: boolean;
    limit?: number;
    offset?: number;
  }) =>
    http.get<StockListRes>('stocks/list', {
      ...params,
      exchanges: params.exchanges?.length
        ? params.exchanges.join(',')
        : undefined,
    }),
  getQuote: (symbol: string) => http.get<QuoteDTO>(`stocks/quote/${symbol}`),
};
