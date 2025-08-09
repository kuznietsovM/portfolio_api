import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { CommentsController } from './comments.controller';
import { ImagesModule } from '../images/images.module';
import { COMMENTS_REPOSITORY, COMMENTS_SERVICE } from './comments.constants';
import { CommentService } from './comments.service';
import { CommentsRepository } from './comments.repository';

@Module({
  imports: [SequelizeModule.forFeature([Comment]), ImagesModule],
  controllers: [CommentsController],
  providers: [
    {
      provide: COMMENTS_SERVICE,
      useClass: CommentService,
    },
    {
      provide: COMMENTS_REPOSITORY,
      useClass: CommentsRepository,
    },
  ],
})
export class CommentsModule {}
