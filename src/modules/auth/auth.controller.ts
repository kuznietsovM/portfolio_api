import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Inject,
  Post,
} from '@nestjs/common';
import { SignUpDto } from './dtos/sign-up.dto';
import { AUTH_SERVICE } from './auth.constants';
import { AuthServiceInterface } from './interfaces/auth-service.interface';
import { LoginDto } from './dtos/login.dto';
import { RefreshDto } from './dtos/refresh.dto';
import { Public } from './decorators/public.decorator';
import { TokensDto } from './dtos/tokens.dto';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import {
  ApiOkResponseDto,
  ApiCreatedResponseDto,
} from 'src/common/swagger/swagger';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';

@Controller({
  version: ['1'],
  path: 'auth',
})
@ApiBadRequestResponse({
  description: 'Wrong data provided',
  type: ErrorResponseDto,
})
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  type: ErrorResponseDto,
})
export class AuthController {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: AuthServiceInterface,
  ) {}

  @Post('/signup')
  @Public()
  @HttpCode(201)
  @ApiCreatedResponseDto(TokensDto)
  @ApiConflictResponse({
    description: 'Already existed',
    type: ErrorResponseDto,
  })
  async signUp(@Body() dto: SignUpDto) {
    return this.authService.signUp(dto);
  }

  @Post('/login')
  @Public()
  @ApiCreatedResponseDto(TokensDto)
  @ApiUnauthorizedResponse({
    description: 'Wrong password',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    type: ErrorResponseDto,
  })
  async login(@Body() dto: LoginDto): Promise<TokensDto> {
    return this.authService.login(dto);
  }

  @Post('/refresh')
  @Public()
  @ApiOkResponseDto(TokensDto)
  @ApiUnauthorizedResponse({
    description: 'Invalid refresh token',
    type: ErrorResponseDto,
  })
  async refresh(@Body() { refreshToken }: RefreshDto): Promise<TokensDto> {
    return this.authService.refresh(refreshToken);
  }

  @Post('/logout')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponseDto(undefined)
  @ApiBearerAuth('accessToken')
  @ApiUnauthorizedResponse({
    description: 'Invalid access token',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    type: ErrorResponseDto,
  })
  async logout(@Body() { refreshToken }: RefreshDto): Promise<void> {
    return this.authService.logout(refreshToken);
  }
}
