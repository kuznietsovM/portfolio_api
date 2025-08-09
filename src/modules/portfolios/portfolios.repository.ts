import { Injectable } from '@nestjs/common';
import { PortfoliosRepositoryInterface } from './interfaces/protfolios-repository.interface';
import { Portfolio } from './portfolio.model';
import { CreatePortfolio } from './types/create-portfolio.type';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class PortfoliosRepository implements PortfoliosRepositoryInterface {
  constructor(
    @InjectModel(Portfolio) private readonly portfolioModel: typeof Portfolio,
  ) {}

  async create(data: CreatePortfolio): Promise<Portfolio> {
    return this.portfolioModel.create(data);
  }

  async findById(id: number): Promise<Portfolio | null> {
    return this.portfolioModel.findByPk(id);
  }

  async delete(id: number): Promise<void> {
    await this.portfolioModel.destroy({
      where: { id },
    });
  }
}
