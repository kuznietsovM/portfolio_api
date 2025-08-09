import { registerAs } from '@nestjs/config';

export type AuthConfigType = {
  jwtSecret: string;
  accessExpire: number;
  refreshExpire: number;
};

export const authConfig = registerAs(
  'auth',
  (): AuthConfigType => ({
    jwtSecret: process.env.JWT_SECRET,
    accessExpire: parseInt(process.env.ACCESS_EXPIRE_TIME_SECONDS),
    refreshExpire: parseInt(process.env.REFRESH_EXPIRE_TIME_SECONDS),
  }),
);
