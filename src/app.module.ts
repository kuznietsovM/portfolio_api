import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { LoggerModule } from './common/logger/logger.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { RedisModule } from './redis/redis.module';
import { PortfoliosModule } from './modules/portfolios/portfolios.module';
import { ImagesModule } from './modules/images/images.module';
import { FilesModule } from './modules/files/files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'node:path';
import { UPLOADS_DIRECTORY } from './modules/files/files.constants';
import { CommentsModule } from './modules/comments/comments.module';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    RedisModule,
    LoggerModule,
    UsersModule,
    AuthModule,
    PortfoliosModule,
    ImagesModule,
    FilesModule,
    ServeStaticModule.forRoot({
      rootPath: path.join(process.cwd(), UPLOADS_DIRECTORY),
      serveRoot: `/` + UPLOADS_DIRECTORY,
    }),
    CommentsModule,
  ],
})
export class AppModule {}
