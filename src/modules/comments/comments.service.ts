import { Inject } from '@nestjs/common';
import { CommentDto } from './dtos/comment.dto';
import { CreateCommentDto } from './dtos/create-comment.dto';
import { CommentsServiceInterface } from './interfaces/comments.service';
import { IMAGES_SERVICE } from '../images/images.constants';
import { ImagesServiceInterface } from '../images/interfaces/images-service.interface';
import { COMMENTS_REPOSITORY } from './comments.constants';
import { CommentsRepositoryInterface } from './interfaces/comments.repository';

export class CommentService implements CommentsServiceInterface {
  constructor(
    @Inject(IMAGES_SERVICE)
    private readonly imagesService: ImagesServiceInterface,
    @Inject(COMMENTS_REPOSITORY)
    private readonly commentsRepository: CommentsRepositoryInterface,
  ) {}

  async create(
    dto: CreateCommentDto,
    userId: number,
    imageId: number,
  ): Promise<CommentDto> {
    await this.imagesService.getById(imageId);
    const comment = await this.commentsRepository.create({
      ...dto,
      userId,
      imageId,
    });
    return new CommentDto(comment.toJSON());
  }
}
