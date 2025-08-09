import { Portfolio } from '../portfolio.model';
import { CreatePortfolio } from '../types/create-portfolio.type';

export interface PortfoliosRepositoryInterface {
  create(data: CreatePortfolio): Promise<Portfolio>;
  findById(id: number): Promise<Portfolio | null>;
  delete(id: number): Promise<void>;
}
