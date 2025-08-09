import { Injectable } from '@nestjs/common';
import { CommentsRepositoryInterface } from './interfaces/comments.repository';
import { InjectModel } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { CreateComment } from './types/create-comment.type';

@Injectable()
export class CommentsRepository implements CommentsRepositoryInterface {
  constructor(
    @InjectModel(Comment) private readonly commentModel: typeof Comment,
  ) {}

  async create(data: CreateComment): Promise<Comment> {
    return this.commentModel.create(data);
  }
}
