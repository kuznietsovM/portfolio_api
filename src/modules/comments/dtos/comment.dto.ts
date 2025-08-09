import { ApiHideProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Comment } from '../comment.model';

export class CommentDto {
  id: number;
  text: string;
  userId: number;

  @Exclude()
  @ApiHideProperty()
  imageId: number;

  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Comment>) {
    Object.assign(this, partial);
  }
}
