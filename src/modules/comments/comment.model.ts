import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from 'src/modules/users/user.model';
import { Image } from '../images/image.model';

@Table
export class Comment extends Model {
  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  text: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  userId?: number;

  @BelongsTo(() => User, { onDelete: 'SET NULL' })
  user?: User;

  @ForeignKey(() => Image)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  imageId: number;

  @BelongsTo(() => Image, { onDelete: 'CASCADE' })
  image?: Image;
}
