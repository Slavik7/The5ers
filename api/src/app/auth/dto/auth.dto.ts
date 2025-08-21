import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { AuthLoginReq, AuthRegisterReq } from '@the5ers/shared-types';

export class RegisterDto implements AuthRegisterReq {
  @IsString() @MaxLength(60) name: string;
  @IsEmail() email: string;
  @IsString() @MinLength(6) password: string;
}

export class LoginDto implements AuthLoginReq {
  @IsEmail() email: string;
  @IsString() password: string;
}
