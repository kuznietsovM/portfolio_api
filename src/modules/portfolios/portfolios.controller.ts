import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreatePortfolioDto } from './dtos/create-portfolio.dto';
import { CurrentUserId } from 'src/modules/auth/decorators/current-user-id.decorator';
import { PORTFOLIOS_SERVICE } from './portfolios.constants';
import { PortfoliosServiceInterface } from './interfaces/portfolios-service.interface';
import { PortfolioDto } from './dtos/portfolio.dto';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';
import {
  ApiCreatedResponseDto,
  ApiOkResponseDto,
} from 'src/common/swagger/swagger';

@Controller({
  version: ['1'],
  path: 'portfolios',
})
@ApiBearerAuth('accessToken')
@ApiBadRequestResponse({
  description: 'Wrong data provided',
  type: ErrorResponseDto,
})
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  type: ErrorResponseDto,
})
export class PortfoliosController {
  constructor(
    @Inject(PORTFOLIOS_SERVICE)
    private readonly portfolioService: PortfoliosServiceInterface,
  ) {}

  @Post()
  @ApiCreatedResponseDto(PortfolioDto)
  async create(
    @CurrentUserId() id: number,
    @Body() dto: CreatePortfolioDto,
  ): Promise<PortfolioDto> {
    return this.portfolioService.create(dto, id);
  }

  @Delete(':id')
  @ApiOkResponseDto(undefined)
  @ApiForbiddenResponse({
    description: 'Is not allowed',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Portfolio is not found',
    type: ErrorResponseDto,
  })
  async delete(
    @CurrentUserId() userId: number,
    @Param('id', ParseIntPipe) portfolioId: number,
  ): Promise<void> {
    return this.portfolioService.delete(portfolioId, userId);
  }
}
