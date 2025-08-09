import { CreatePortfolioDto } from '../dtos/create-portfolio.dto';
import { PortfolioDto } from '../dtos/portfolio.dto';

export interface PortfoliosServiceInterface {
  create(dto: CreatePortfolioDto, userId: number): Promise<PortfolioDto>;
  delete(portfolioId: number, userId: number): Promise<void>;
  getOwned(portfolioId: number, userId: number): Promise<PortfolioDto>;
  getById(id: number): Promise<PortfolioDto>;
}
