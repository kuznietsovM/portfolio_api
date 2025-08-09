import { CommentDto } from '../dtos/comment.dto';
import { CreateCommentDto } from '../dtos/create-comment.dto';

export interface CommentsServiceInterface {
  create(
    dto: CreateCommentDto,
    userId: number,
    imageId: number,
  ): Promise<CommentDto>;
}
