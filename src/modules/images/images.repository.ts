import { InjectModel } from '@nestjs/sequelize';
import { ImagesRepositoryInterface } from './interfaces/images-repository.interface';
import { Image } from './image.model';
import { CreateImage } from './types/create-image.type';
import { Portfolio } from 'src/modules/portfolios/portfolio.model';
import { Comment } from '../comments/comment.model';

export class ImagesRepository implements ImagesRepositoryInterface {
  constructor(@InjectModel(Image) private readonly imageModel: typeof Image) {}

  async create(data: CreateImage): Promise<Image> {
    return this.imageModel.create(data);
  }

  async findAll(): Promise<Image[]> {
    return this.imageModel.findAll({
      include: [Portfolio, Comment],
      order: [['creationDate', 'DESC']],
    });
  }

  async findById(id: number): Promise<Image> {
    return this.imageModel.findByPk(id);
  }

  async delete(id: number): Promise<void> {
    await this.imageModel.destroy({
      where: { id },
    });
  }
}
