import { HoldingStockDTO } from './stocks';

export type PortfolioDTO = {
  _id: string;
  userId: string;
  holdings: HoldingStockDTO[];
  createdAt?: string;
  updatedAt?: string;
};

export type AddHoldingReq = HoldingStockDTO;
