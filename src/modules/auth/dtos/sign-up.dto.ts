import { IsEmail, IsStrongPassword, MaxLength } from 'class-validator';

export class SignUpDto {
  @IsEmail()
  @MaxLength(64)
  email: string;

  @IsStrongPassword(
    {
      minLength: 8,
      minSymbols: 0,
    },
    {
      message:
        'password length must be at least 8 and password must contain 1 lowercase letter, 1 uppercase letter, 1 number',
    },
  )
  @MaxLength(32)
  password: string;
}
