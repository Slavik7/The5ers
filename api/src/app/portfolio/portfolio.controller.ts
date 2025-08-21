import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PortfolioService } from './portfolio.service';
import { AddHoldingDto } from './dto/add-holding.dto';

@Controller('portfolio')
@UseGuards(JwtAuthGuard)
export class PortfolioController {
  constructor(private readonly svc: PortfolioService) {}

  // Ensure portfolio exists and return it
  @Get('me')
  async myPortfolio(@Req() req: any) {
    return this.svc.ensureForUser(req.user.userId);
  }

  // Add a symbol to my portfolio
  @Post('holdings')
  add(@Req() req: any, @Body() dto: AddHoldingDto) {
    return this.svc.addHolding(req.user.userId, {
      symbol: dto.symbol,
      name: dto.name,
    });
  }

  // Remove a symbol
  @Delete('holdings/:symbol')
  remove(@Req() req: any, @Param('symbol') symbol: string) {
    return this.svc.removeHolding(req.user.userId, symbol);
  }

  // Optional: clear
  @Delete('holdings')
  clear(@Req() req: any) {
    return this.svc.clear(req.user.userId);
  }
}
