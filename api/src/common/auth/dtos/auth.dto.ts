import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}

export class LogoutDto {
  @IsString()
  @MinLength(32)
  refreshToken: string;
}
