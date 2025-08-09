import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Config } from '../../../config/config.interface';
import { AuthConfigType } from 'src/config/auth/auth.config';
import { TokenPayload } from '../types/token-payload.type';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService<Config>) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<AuthConfigType>('auth').jwtSecret,
    });
  }

  validate(payload: TokenPayload): number {
    return payload.userId;
  }
}
