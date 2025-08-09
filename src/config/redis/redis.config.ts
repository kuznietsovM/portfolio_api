import { RedisModuleOptions } from '@nestjs-modules/ioredis';
import { registerAs } from '@nestjs/config';

export const redisConfig = registerAs(
  'redis',
  (): RedisModuleOptions => ({
    type: 'single',
    options: {
      host: process.env.REDIS_HOST,
      port: parseInt(process.env.REDIS_PORT),
    },
  }),
);
