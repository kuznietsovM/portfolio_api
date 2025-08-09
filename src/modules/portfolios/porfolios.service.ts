import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PortfoliosServiceInterface } from './interfaces/portfolios-service.interface';
import { CreatePortfolioDto } from './dtos/create-portfolio.dto';
import { PortfolioDto } from './dtos/portfolio.dto';
import { PORTFOLIOS_REPOSITORY } from './portfolios.constants';
import { PortfoliosRepositoryInterface } from './interfaces/protfolios-repository.interface';
import { FILES_SERVICE } from 'src/modules/files/files.constants';
import { FilesServiceInterface } from 'src/modules/files/interfaces/files-service.interface';
import * as path from 'node:path';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class PortfoliosService implements PortfoliosServiceInterface {
  constructor(
    @Inject(PORTFOLIOS_REPOSITORY)
    private readonly portfoliosRepository: PortfoliosRepositoryInterface,
    @Inject(FILES_SERVICE) private readonly filesService: FilesServiceInterface,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(PortfoliosService.name);
  }

  async create(dto: CreatePortfolioDto, userId: number): Promise<PortfolioDto> {
    const portfolio = await this.portfoliosRepository.create({
      ...dto,
      userId,
    });

    return new PortfolioDto(portfolio.toJSON());
  }

  async delete(portfolioId: number, userId: number): Promise<void> {
    await this.getOwned(portfolioId, userId);
    await this.portfoliosRepository.delete(portfolioId);
    this.filesService
      .delete(path.join(userId.toString(), portfolioId.toString()))
      .catch((e) => this.logger.warn(e));
  }

  async getOwned(portfolioId: number, userId: number): Promise<PortfolioDto> {
    const portfolio = await this.getById(portfolioId);

    if (portfolio.userId != userId)
      throw new ForbiddenException(`Action is not allowed.`);

    return portfolio;
  }

  async getById(id: number): Promise<PortfolioDto> {
    const portfolio = await this.portfoliosRepository.findById(id);
    if (!portfolio) throw new NotFoundException('Portfolio is not found.');

    return new PortfolioDto(portfolio.toJSON());
  }
}
