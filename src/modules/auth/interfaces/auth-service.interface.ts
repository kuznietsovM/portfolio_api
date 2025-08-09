import { LoginDto } from '../dtos/login.dto';
import { SignUpDto } from '../dtos/sign-up.dto';
import { TokensDto } from '../dtos/tokens.dto';

export interface AuthServiceInterface {
  signUp(dto: SignUpDto): Promise<TokensDto>;
  login(dto: LoginDto): Promise<TokensDto>;
  refresh(refreshToken: string): Promise<TokensDto>;
  logout(refreshToken: string): Promise<void>;
}
