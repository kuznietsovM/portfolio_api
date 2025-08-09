import { InferCreationAttributes } from 'sequelize';
import { Comment } from '../comment.model';

export type CreateComment = InferCreationAttributes<Comment>;
