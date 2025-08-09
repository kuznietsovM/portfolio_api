import {
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { CurrentUserId } from 'src/modules/auth/decorators/current-user-id.decorator';
import { USERS_SERVICE } from './users.constants';
import { UsersServiceInterface } from './interfaces/user-service.interface';
import {
  ApiBearerAuth,
  ApiExtraModels,
  ApiInternalServerErrorResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';
import { ApiOkResponseDto } from 'src/common/swagger/swagger';

@Controller({
  version: ['1'],
  path: 'users',
})
@ApiBearerAuth('accessToken')
@ApiOkResponseDto(undefined)
@ApiUnauthorizedResponse({
  description: 'Unauthorized',
  type: ErrorResponseDto,
})
@ApiNotFoundResponse({ description: 'Not found', type: ErrorResponseDto })
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  type: ErrorResponseDto,
})
export class UsersController {
  constructor(
    @Inject(USERS_SERVICE) private readonly usersService: UsersServiceInterface,
  ) {}

  @Delete('me')
  @ApiOkResponse(undefined)
  async delete(@CurrentUserId() id: number) {
    return this.usersService.delete(id);
  }
}
