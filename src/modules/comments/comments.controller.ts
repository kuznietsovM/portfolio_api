import {
  Body,
  Controller,
  Inject,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateCommentDto } from './dtos/create-comment.dto';
import { CurrentUserId } from '../auth/decorators/current-user-id.decorator';
import { COMMENTS_SERVICE } from './comments.constants';
import { CommentsServiceInterface } from './interfaces/comments.service';
import { CommentDto } from './dtos/comment.dto';
import {
  ApiCreatedResponseDto,
  ApiOkResponseDto,
} from 'src/common/swagger/swagger';
import {
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';

@Controller({
  version: ['1'],
})
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  type: ErrorResponseDto,
})
export class CommentsController {
  constructor(
    @Inject(COMMENTS_SERVICE)
    private readonly commentsSerive: CommentsServiceInterface,
  ) {}

  @Post('images/:id/comments')
  @ApiCreatedResponseDto(CommentDto)
  @ApiNotFoundResponse({
    type: ErrorResponseDto,
    description: 'Image is not found',
  })
  async create(
    @CurrentUserId() userId: number,
    @Body() dto: CreateCommentDto,
    @Param('id', ParseIntPipe) imageId: number,
  ): Promise<CommentDto> {
    return this.commentsSerive.create(dto, userId, imageId);
  }
}
