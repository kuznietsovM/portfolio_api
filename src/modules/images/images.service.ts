import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ImagesServiceInterface } from './interfaces/images-service.interface';
import { CreateImageDto } from './dtos/create-image.dto';
import { ImageDto } from './dtos/image.dto';
import { PORTFOLIOS_SERVICE } from 'src/modules/portfolios/portfolios.constants';
import { PortfoliosServiceInterface } from 'src/modules/portfolios/interfaces/portfolios-service.interface';
import {
  FILES_SERVICE,
  UPLOADS_DIRECTORY,
} from 'src/modules/files/files.constants';
import { FilesServiceInterface } from 'src/modules/files/interfaces/files-service.interface';
import * as path from 'node:path';
import { IMAGES_REPOSITORY } from './images.constants';
import { ImagesRepositoryInterface } from './interfaces/images-repository.interface';
import { ConfigService } from '@nestjs/config';
import { Config } from 'src/config/config.interface';
import { AppConfigType } from 'src/config/app/app.config';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class ImagesService implements ImagesServiceInterface {
  constructor(
    @Inject(PORTFOLIOS_SERVICE)
    private readonly portfoliosService: PortfoliosServiceInterface,
    @Inject(FILES_SERVICE) private readonly filesService: FilesServiceInterface,
    @Inject(IMAGES_REPOSITORY)
    private readonly imagesRepository: ImagesRepositoryInterface,
    private readonly configService: ConfigService<Config>,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(ImagesService.name);
  }

  async create(
    dto: CreateImageDto,
    imageFile: Express.Multer.File,
    userId: number,
    portfolioId: number,
  ): Promise<ImageDto> {
    const portfolio = await this.portfoliosService.getOwned(
      portfolioId,
      userId,
    );
    const filePath = path.join(userId.toString(), portfolioId.toString());

    const fileName = await this.filesService.upload(imageFile, filePath);

    const image = await this.imagesRepository.create({
      ...dto,
      portfolioId,
      url: this.url(userId, portfolioId, fileName),
    });

    return new ImageDto(image.toJSON(), portfolio);
  }

  async getFeed(): Promise<ImageDto[]> {
    const images = await this.imagesRepository.findAll();
    return images.map(
      (image) => new ImageDto(image.toJSON(), image.portfolio.toJSON()),
    );
  }

  async delete(id: number, userId: number): Promise<void> {
    const image = await this.imagesRepository.findById(id);
    if (!image) throw new NotFoundException(`Image is not found.`);

    await this.portfoliosService.getOwned(image.portfolioId, userId);

    await this.imagesRepository.delete(id);

    const filePath = image.url.split(UPLOADS_DIRECTORY)[1];
    this.filesService.delete(filePath).catch((e) => this.logger.warn(e));
  }

  async getById(id: number): Promise<ImageDto> {
    const image = await this.imagesRepository.findById(id);
    if (!image) throw new NotFoundException(`Image is not found.`);
    return new ImageDto(image);
  }

  private url(userId: number, portfolioId: number, fileName: string): string {
    const host = this.configService.get<AppConfigType>('app').storageHost;
    return (
      `${host}/` +
      path.join(
        UPLOADS_DIRECTORY,
        userId.toString(),
        portfolioId.toString(),
        fileName,
      )
    );
  }
}
