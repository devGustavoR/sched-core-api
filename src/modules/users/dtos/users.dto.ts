import { IsNotEmpty, IsString } from 'class-validator';

export class userDto {
  @IsString()
  @IsNotEmpty()
  NOME: string;

  @IsString()
  @IsNotEmpty()
  EMAIL: string;

  @IsString()
  @IsNotEmpty()
  PASSWORD_HASH: string;
}
