import { IsString, MaxLength } from 'class-validator';
import { AddHoldingReq } from '@the5ers/shared-types';
import { Transform } from 'class-transformer';

export class AddHoldingDto implements AddHoldingReq {
  @IsString()
  @MaxLength(10)
  @Transform(({ value }) => String(value).toUpperCase().trim())
  symbol!: string;
  @IsString()
  name!: string;
}
