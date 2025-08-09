import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { USERS_REPOSITORY } from 'src/modules/users/users.constants';
import { AuthServiceInterface } from './interfaces/auth-service.interface';
import { SignUpDto } from './dtos/sign-up.dto';
import { TokensDto } from './dtos/tokens.dto';
import { hash, compare } from 'bcrypt';
import { REFRESH_TOKEN_REPOSITORY } from './auth.constants';
import { LoginDto } from './dtos/login.dto';
import { TokenPayload } from './types/token-payload.type';
import { RefreshTokenRepositoryInterface } from './interfaces/refresh-token-repository.interface';
import { JwtService } from '@nestjs/jwt';
import { UsersRepositoryInterface } from 'src/modules/users/interfaces/user-repository.interface';

@Injectable()
export class AuthService implements AuthServiceInterface {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: UsersRepositoryInterface,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokenRepository: RefreshTokenRepositoryInterface,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(dto: SignUpDto): Promise<TokensDto> {
    const existed = await this.usersRepository.findByEmail(dto.email);
    if (existed)
      throw new ConflictException(
        `User with email ${dto.email} has already existed.`,
      );

    const passwordHash = await hash(dto.password, 10);

    const user = await this.usersRepository.create({ ...dto, passwordHash });
    return await this.generateTokens({ userId: user.id });
  }

  async login(dto: LoginDto): Promise<TokensDto> {
    const user = await this.usersRepository.findByEmail(dto.email);
    if (!user)
      throw new NotFoundException(
        `User with email ${dto.email} was not found.`,
      );

    const isValidPassword = await compare(dto.password, user.passwordHash);
    if (!isValidPassword) throw new UnauthorizedException(`Invalid password.`);

    return await this.generateTokens({ userId: user.id });
  }

  async refresh(refreshToken: string): Promise<TokensDto> {
    const payload = await this.refreshTokenRepository.delete(refreshToken);
    if (!payload) throw new UnauthorizedException(`Invalid token.`);

    return this.generateTokens(payload);
  }

  async logout(refreshToken: string): Promise<void> {
    const payload = await this.refreshTokenRepository.delete(refreshToken);
    if (!payload) throw new NotFoundException(`Token not found`);

    const user = await this.usersRepository.findById(payload.userId);
    if (!user) throw new NotFoundException(`User not found.`);
  }

  private async generateTokens(payload: TokenPayload): Promise<TokensDto> {
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.refreshTokenRepository.create(payload);
    return { accessToken, refreshToken };
  }
}
