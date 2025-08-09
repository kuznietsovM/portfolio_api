import { InferCreationAttributes } from 'sequelize';
import { User } from '../user.model';

export type CreateUser = InferCreationAttributes<User>;
