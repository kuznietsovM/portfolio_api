import { Module } from '@nestjs/common';
import { USERS_REPOSITORY, USERS_SERVICE } from './users.constants';
import { UsersRepository } from './users.repository';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import { UsersController } from './users.controller';
import { FilesModule } from 'src/modules/files/files.module';
import { UsersService } from './users.service';

@Module({
  imports: [SequelizeModule.forFeature([User]), FilesModule],
  providers: [
    {
      provide: USERS_REPOSITORY,
      useClass: UsersRepository,
    },
    {
      provide: USERS_SERVICE,
      useClass: UsersService,
    },
  ],
  exports: [USERS_REPOSITORY],
  controllers: [UsersController],
})
export class UsersModule {}
