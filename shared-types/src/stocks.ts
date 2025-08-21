export type QuoteDTO = {
  symbol: string;
  name?: string;
  price: number | null;
  change: number | null;
  changePct: number | null; // today's % change
  previousClose?: number | null;
  timestamp?: number | null; // unix seconds if provided by API
};

export type HoldingStockDTO = {
  symbol: string;
  name?: string;
};

export type StockItem = HoldingStockDTO & {
  price?: number;
  changePct?: number;
  isOwn?: boolean;
  exchange?: string; // e.g. "NASDAQ", "NYSE"
};
