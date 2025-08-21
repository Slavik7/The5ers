import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PortfolioDocument = HydratedDocument<Portfolio>;

@Schema({ _id: false })
export class Holding {
  @Prop({ required: true })
  symbol: string;

  @Prop({ required: true })
  name: string;
}
export const HoldingSchema = SchemaFactory.createForClass(Holding);

@Schema({ timestamps: true })
export class Portfolio {
  @Prop({ required: true, unique: true, index: true })
  userId: string;

  @Prop({ type: [Holding], default: [] })
  holdings: Holding[];
}

export const PortfolioSchema = SchemaFactory.createForClass(Portfolio);
