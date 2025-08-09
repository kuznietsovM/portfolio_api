import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Config } from '../config/config.interface';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Config>) => ({
        ...configService.get('db'),
        autoLoadModels: true,
        logging: false,
        synchronize: false,
      }),
    }),
  ],
})
export class DatabaseModule {}
