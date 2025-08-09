import { Comment } from '../comment.model';
import { CreateComment } from '../types/create-comment.type';

export interface CommentsRepositoryInterface {
  create(data: CreateComment): Promise<Comment>;
}
