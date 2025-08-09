import { IsString, MaxLength } from 'class-validator';
import { SignUpDto } from './sign-up.dto';

export class LoginDto extends SignUpDto {
  @IsString()
  @MaxLength(32)
  password: string;
}
