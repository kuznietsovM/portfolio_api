import { Injectable } from '@nestjs/common';
import { RefreshTokenRepositoryInterface } from './interfaces/refresh-token-repository.interface';
import { InjectRedis } from '@nestjs-modules/ioredis';
import Redis from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { Config } from '../../config/config.interface';
import { AuthConfigType } from 'src/config/auth/auth.config';
import * as crypto from 'crypto';
import { TokenPayload } from './types/token-payload.type';

@Injectable()
export class RefreshTokenRepository implements RefreshTokenRepositoryInterface {
  private duration: number;

  constructor(
    @InjectRedis() private readonly redis: Redis,
    private readonly configService: ConfigService<Config>,
  ) {
    this.duration =
      this.configService.get<AuthConfigType>('auth').refreshExpire;
  }

  private generate(): string {
    return crypto.randomBytes(64).toString('hex');
  }

  private key(token: string): string {
    return `RT:${token}`;
  }

  async create(payload: TokenPayload): Promise<string> {
    const token = this.generate();
    await this.redis.setex(
      this.key(token),
      this.duration,
      JSON.stringify(payload),
    );

    return token;
  }

  async getPayload(token: string): Promise<TokenPayload | null> {
    const stored = await this.redis.get(this.key(token));
    if (!stored) return null;
    return JSON.parse(stored);
  }

  async delete(token: string): Promise<TokenPayload | null> {
    const deleted = await this.redis.getdel(this.key(token));
    console.log(deleted);
    if (!deleted) return null;
    return JSON.parse(deleted);
  }
}
