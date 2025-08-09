import {
  Column,
  DataType,
  HasMany,
  Index,
  Model,
  Table,
} from 'sequelize-typescript';
import { Portfolio } from 'src/modules/portfolios/portfolio.model';

@Table({
  timestamps: false,
})
export class User extends Model {
  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  @Index
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  passwordHash: string;

  @HasMany(() => Portfolio)
  portfolios?: Portfolio[];
}
