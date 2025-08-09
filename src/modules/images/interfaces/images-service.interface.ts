import { CreateImageDto } from '../dtos/create-image.dto';
import { ImageDto } from '../dtos/image.dto';

export interface ImagesServiceInterface {
  create(
    dto: CreateImageDto,
    imageFile: Express.Multer.File,
    userId: number,
    portfolioId: number,
  ): Promise<ImageDto>;
  getFeed(): Promise<ImageDto[]>;
  delete(id: number, userId: number): Promise<void>;
  getById(id: number): Promise<ImageDto>;
}
