import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Index,
  Model,
  Table,
} from 'sequelize-typescript';
import { Portfolio } from 'src/modules/portfolios/portfolio.model';
import { Comment } from '../comments/comment.model';

@Table({
  timestamps: false,
})
export class Image extends Model {
  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  url: string;

  @HasMany(() => Comment)
  comments?: Comment[];

  @ForeignKey(() => Portfolio)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  portfolioId: number;

  @BelongsTo(() => Portfolio, { onDelete: 'CASCADE' })
  portfolio?: Portfolio;

  @Column({
    field: 'creationDate',
    type: DataType.DATE,
    defaultValue: DataType.NOW,
  })
  @Index({ order: 'DESC' })
  creationDate: Date;
}
