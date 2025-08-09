import { TokenPayload } from '../types/token-payload.type';

export interface RefreshTokenRepositoryInterface {
  create(payload: TokenPayload): Promise<string>;
  getPayload(token: string): Promise<TokenPayload | null>;
  delete(token: string): Promise<TokenPayload | null>;
}
