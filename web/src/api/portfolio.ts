import { http } from '../lib/http';
import type {
  PortfolioDTO,
  AddHoldingReq,
  HoldingStockDTO,
} from '@the5ers/shared-types';

export const portfolioApi = {
  mine: () => http.get<PortfolioDTO>('portfolio/me'),
  addHolding: (holding: HoldingStockDTO) =>
    http.post<PortfolioDTO>('portfolio/holdings', holding as AddHoldingReq),
  removeHolding: (symbol: string) =>
    http.del<PortfolioDTO>(`portfolio/holdings/${encodeURIComponent(symbol)}`),
  clear: () => http.del<PortfolioDTO>('portfolio/holdings'),
};
