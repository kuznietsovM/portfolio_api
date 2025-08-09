import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { redisConfig } from './redis/redis.config';
import { authConfig } from './auth/auth.config';
import { appConfig } from './app/app.config';
import { configSchema } from './config.schema';
import { dbConfig } from './database/db.config';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      load: [dbConfig, redisConfig, authConfig, appConfig],
      validationSchema: configSchema,
      validationOptions: { abortEarly: true },
    }),
  ],
})
export class ConfigModule {}
