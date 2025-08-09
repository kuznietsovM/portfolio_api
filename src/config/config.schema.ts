import * as Joi from 'joi';
import * as crypto from 'crypto';

export const configSchema = Joi.object({
  PORT: Joi.number().default(3000),
  STORAGE_HOST: Joi.string().default(`http://localhost:3000`),

  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_DATABASE: Joi.string().default('portfolio'),

  JWT_SECRET: Joi.string().default(crypto.randomBytes(32).toString()),
  ACCESS_EXPIRE_TIME_SECONDS: Joi.number().default(15 * 60), //15 minutes
  REFRESH_EXPIRE_TIME_SECONDS: Joi.number().default(10 * 24 * 60 * 60), // 10 days

  REDIS_HOST: Joi.string().default('redis'),
  REDIS_PORT: Joi.number().default(6379),
});
