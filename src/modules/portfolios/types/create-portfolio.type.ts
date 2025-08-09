import { InferCreationAttributes } from 'sequelize';
import { Portfolio } from '../portfolio.model';

export type CreatePortfolio = InferCreationAttributes<Portfolio>;
