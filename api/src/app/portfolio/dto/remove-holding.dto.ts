import { IsString, Length } from 'class-validator';
import { Transform } from 'class-transformer';

export class RemoveHoldingDto {
  @IsString()
  @Length(1, 10)
  @Transform(({ value }) => String(value).toUpperCase().trim())
  symbol!: string;
}
