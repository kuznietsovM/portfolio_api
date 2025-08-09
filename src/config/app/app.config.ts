import { registerAs } from '@nestjs/config';

export type AppConfigType = {
  port: number;
  storageHost: string;
};

export const appConfig = registerAs(
  'app',
  (): AppConfigType => ({
    port: parseInt(process.env.PORT),
    storageHost: process.env.STORAGE_HOST,
  }),
);
