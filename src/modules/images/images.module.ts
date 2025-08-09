import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Comment } from '../comments/comment.model';
import { Image } from './image.model';
import { ImagesController } from './images.controller';
import { PortfoliosModule } from 'src/modules/portfolios/portfolios.module';
import { IMAGES_REPOSITORY, IMAGES_SERVICE } from './images.constants';
import { ImagesService } from './images.service';
import { ImagesRepository } from './images.repository';
import { FilesModule } from 'src/modules/files/files.module';

@Module({
  imports: [SequelizeModule.forFeature([Image]), PortfoliosModule, FilesModule],
  controllers: [ImagesController],
  providers: [
    {
      provide: IMAGES_SERVICE,
      useClass: ImagesService,
    },
    {
      provide: IMAGES_REPOSITORY,
      useClass: ImagesRepository,
    },
  ],
  exports: [IMAGES_SERVICE],
})
export class ImagesModule {}
