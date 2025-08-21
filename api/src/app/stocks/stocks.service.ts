import {
  Injectable,
  BadRequestException,
  Inject,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { QuoteDTO } from '@the5ers/shared-types';

const US_EXCHANGES = new Set([
  'NASDAQ',
  'NYSE',
  'AMEX',
  'NYSEAMERICAN',
  'NYSEARCA',
  'OTC',
  'BATS',
]);

function getExchangeShort(r: any): string {
  return (r?.exchangeShortName || r?.exchange || '').toUpperCase();
}

function isFmpErrorPayload(data: any): data is { ['Error Message']: string } {
  return !!data && typeof data === 'object' && 'Error Message' in data;
}

type RawDir = {
  symbol: string;
  name?: string;
  price?: number;
  exchange?: string;
  exchangeShortName?: string;
};

export type StockDirItem = {
  symbol: string;
  name: string;
  exchange?: string;
  price?: number;
};

export type StockListResponse = {
  total: number;
  items: StockDirItem[];
};

@Injectable()
export class StocksService {
  private readonly base = 'https://financialmodelingprep.com';

  constructor(
    private http: HttpService,
    private cfg: ConfigService,
    @Inject(CACHE_MANAGER) private cache: Cache
  ) {}

  private get apiKey() {
    const k = this.cfg.get<string>('FMP_API_KEY');
    if (!k) throw new Error('Missing FMP_API_KEY');
    return k;
  }

  /** US-only guard (default true). Set STOCKS_US_ONLY=false to disable. */
  private get usOnly() {
    const v = this.cfg.get<string>('STOCKS_US_ONLY');
    return v === undefined || v === null || v.toLowerCase() !== 'false';
  }

  /** Load and cache the upstream directory once (1h). */
  private async getDirectory(tradable = true): Promise<RawDir[]> {
    const cacheKey = `stocks:${tradable ? 'tradable' : 'all'}`;
    let rows = await this.cache.get<RawDir[]>(cacheKey);
    if (!rows) {
      const path = tradable
        ? '/api/v3/available-traded/list'
        : '/api/v3/stock/list';
      const url = `${this.base}${path}?apikey=${this.apiKey}`;
      const { data } = await firstValueFrom(this.http.get(url));
      if (isFmpErrorPayload(data)) {
        throw new BadRequestException(data['Error Message']);
      }
      if (!Array.isArray(data)) {
        throw new BadRequestException('Upstream response invalid');
      }
      rows = data as RawDir[];
      await this.cache.set(cacheKey, rows, 60 * 60 * 1000); // 1 hour
    }
    return rows!;
  }

  /**
   * Paginated directory (server-side filter + pagination).
   * - tradable=true uses /api/v3/available-traded/list (smaller)
   * - tradable=false uses /api/v3/stock/list (huge)
   * Always US-only if STOCKS_US_ONLY is true.
   */
  async list(opts: {
    tradable?: boolean;
    exchanges?: string[]; // multi
    q?: string;
    limit?: number;
    offset?: number;
  }): Promise<StockListResponse> {
    const tradable = opts.tradable !== false; // default true

    // normalize exchanges -> UPPERCASE set
    const exSet = new Set(
      (opts.exchanges ?? []).map((s) => s.toUpperCase().trim()).filter(Boolean)
    );

    const qLower = opts.q?.trim().toLowerCase() ?? null;

    const limit = Number.isFinite(opts.limit as number)
      ? Math.max(1, Math.min(200, Number(opts.limit)))
      : 50;
    const offset = Number.isFinite(opts.offset as number)
      ? Math.max(0, Number(opts.offset))
      : 0;

    const rows = await this.getDirectory(tradable);

    // Global US-only filter (default on)
    const base = this.usOnly
      ? rows.filter((r) => US_EXCHANGES.has(getExchangeShort(r)))
      : rows;

    const filtered = base.filter((r) => {
      const sym = r.symbol ?? '';
      const nm = r.name ?? '';
      const exch = getExchangeShort(r);

      const passQ = qLower
        ? sym.toLowerCase().includes(qLower) ||
          nm.toLowerCase().includes(qLower)
        : true;

      // ✅ multi-exchange: if none selected -> allow all
      const passEx = exSet.size ? exSet.has(exch) : true;

      return passQ && passEx;
    });

    const total = filtered.length;

    const items = filtered
      .slice(offset, offset + limit)
      .map<StockDirItem>((r) => ({
        symbol: r.symbol,
        name: r.name ?? '',
        exchange: r.exchangeShortName || r.exchange,
        price: r.price,
      }));

    return { total, items };
  }

  /** Get one symbol's latest quote. US-only enforced if enabled. */
  async getQuote(symbolRaw: string): Promise<QuoteDTO> {
    const symbol = symbolRaw?.trim().toUpperCase();
    if (!symbol) throw new BadRequestException('Symbol is required');

    // US-only validation using cached tradable directory
    if (this.usOnly) {
      const dir = await this.getDirectory(true);
      const isUS = dir.some(
        (r) => r.symbol === symbol && US_EXCHANGES.has(getExchangeShort(r))
      );
      if (!isUS) {
        throw new BadRequestException(
          'Free plan supports US-listed symbols only'
        );
      }
    }

    const cacheKey = `quote:${symbol}`;
    const cached = await this.cache.get<QuoteDTO>(cacheKey);
    if (cached) return cached;

    const url = `${this.base}/api/v3/quote/${encodeURIComponent(
      symbol
    )}?apikey=${this.apiKey}`;
    const { data } = await firstValueFrom(this.http.get(url));

    if (isFmpErrorPayload(data)) {
      throw new BadRequestException(data['Error Message']);
    }
    if (!Array.isArray(data) || !data[0]) {
      throw new NotFoundException('Symbol not found');
    }

    const q = data[0];
    const dto: QuoteDTO = {
      symbol: q.symbol,
      name: q.name,
      price: q.price ?? null,
      change: q.change ?? null,
      changePct: q.changesPercentage ?? null, // already percent
      previousClose: q.previousClose ?? null,
      timestamp: q.timestamp ?? null,
    };

    await this.cache.set(cacheKey, dto, 15_000); // 15s to save rate limit
    return dto;
  }
}
