import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Portfolio, PortfolioDocument } from './schemas/portfolio.schema';
import { AddHoldingDto } from './dto/add-holding.dto';

@Injectable()
export class PortfolioService {
  constructor(
    @InjectModel(Portfolio.name) private model: Model<PortfolioDocument>
  ) {}

  // Create if missing; return the doc
  ensureForUser(userId: string) {
    return this.model
      .findOneAndUpdate(
        { userId },
        { $setOnInsert: { userId, holdings: [] } },
        { new: true, upsert: true }
      )
      .lean();
  }

  async getMine(userId: string) {
    const doc = await this.model.findOne({ userId }).lean();
    if (!doc) throw new NotFoundException('Portfolio not found');
    return doc;
  }

  // add symbol (uppercased), avoid duplicates
  async addHolding(userId: string, dto: AddHoldingDto) {
    await this.ensureForUser(userId);
    const res = await this.model.updateOne(
      { userId, 'holdings.symbol': { $ne: dto.symbol } }, // only if symbol not present
      { $push: { holdings: { symbol: dto.symbol, name: dto.name } } }
    );
    return this.getMine(userId);
  }

  // remove symbol
  async removeHolding(userId: string, symbol: string) {
    const res = await this.model.updateOne(
      { userId },
      { $pull: { holdings: { symbol } } }
    );
    if (res.matchedCount === 0)
      throw new NotFoundException('Portfolio not found');
    return this.getMine(userId);
  }

  // optional: clear all holdings
  clear(userId: string) {
    return this.model
      .findOneAndUpdate({ userId }, { $set: { holdings: [] } }, { new: true })
      .lean();
  }
}
