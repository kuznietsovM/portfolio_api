import { Image } from '../image.model';
import { CreateImage } from '../types/create-image.type';

export interface ImagesRepositoryInterface {
  create(data: CreateImage): Promise<Image>;
  findAll(): Promise<Image[]>;
  findById(id: number): Promise<Image>;
  delete(id: number): Promise<void>;
}
