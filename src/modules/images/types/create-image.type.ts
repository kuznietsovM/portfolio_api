import { InferCreationAttributes } from 'sequelize';
import { Image } from '../image.model';

export type CreateImage = Omit<InferCreationAttributes<Image>, 'creationDate'>;
