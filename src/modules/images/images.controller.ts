import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImageValidationPipe } from 'src/modules/files/pipes/image-validation.pipe';
import { CreateImageDto } from './dtos/create-image.dto';
import { CurrentUserId } from '../auth/decorators/current-user-id.decorator';
import { IMAGES_SERVICE } from './images.constants';
import { ImagesServiceInterface } from './interfaces/images-service.interface';
import { Public } from '../auth/decorators/public.decorator';
import { ImageDto } from './dtos/image.dto';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';
import {
  ApiCreatedResponseDto,
  ApiOkResponseDto,
} from 'src/common/swagger/swagger';

@Controller({
  version: ['1'],
})
@ApiExtraModels(ImageDto)
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  type: ErrorResponseDto,
})
export class ImagesController {
  constructor(
    @Inject(IMAGES_SERVICE)
    private readonly imagesService: ImagesServiceInterface,
  ) {}

  @Post('portfolios/:portfolioId/images')
  @UseInterceptors(FileInterceptor('image'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: {
          type: 'string',
          format: 'binary',
        },
        name: {
          type: 'string',
        },
        description: {
          type: 'string',
          nullable: true,
        },
      },
    },
  })
  @ApiBearerAuth('accessToken')
  @ApiCreatedResponseDto(ImageDto)
  @ApiBadRequestResponse({
    description: 'Wrong data provided',
    type: ErrorResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized',
    type: ErrorResponseDto,
  })
  @ApiForbiddenResponse({
    description: 'Is not allowed',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Portfolio is not found',
    type: ErrorResponseDto,
  })
  async create(
    @CurrentUserId() userId: number,
    @Param('portfolioId', ParseIntPipe) portfolioId: number,
    @Body() dto: CreateImageDto,
    @UploadedFile(ImageValidationPipe) image: Express.Multer.File,
  ): Promise<ImageDto> {
    return this.imagesService.create(dto, image, userId, portfolioId);
  }

  @Delete('images/:id')
  @ApiBearerAuth('accessToken')
  @ApiOkResponseDto(undefined)
  @ApiNoContentResponse({ description: 'Success', type: ErrorResponseDto })
  @ApiBadRequestResponse({
    description: 'Wrong data provided',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Image is not found',
    type: ErrorResponseDto,
  })
  async delete(
    @Param('id') id: number,
    @CurrentUserId() userId: number,
  ): Promise<void> {
    return this.imagesService.delete(id, userId);
  }

  @Get('images/feed')
  @Public()
  @ApiOkResponseDto(ImageDto, true)
  async feed(): Promise<ImageDto[]> {
    return this.imagesService.getFeed();
  }
}
