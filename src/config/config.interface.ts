import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { AppConfigType } from './app/app.config';
import { AuthConfigType } from './auth/auth.config';
import { RedisModuleOptions } from '@nestjs-modules/ioredis';

export interface Config {
  app: AppConfigType;
  auth: AuthConfigType;
  db: SequelizeModuleOptions;
  redis: RedisModuleOptions;
}
