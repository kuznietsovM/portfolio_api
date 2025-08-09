import { PortfolioDto } from 'src/modules/portfolios/dtos/portfolio.dto';
import { CreateImageDto } from './create-image.dto';
import { Image } from '../image.model';
import { Portfolio } from 'src/modules/portfolios/portfolio.model';
import { Exclude } from 'class-transformer';
import { ApiHideProperty, ApiSchema } from '@nestjs/swagger';
import { CommentDto } from 'src/modules/comments/dtos/comment.dto';

export class ImageDto extends CreateImageDto {
  id: number;
  url: string;
  creationDate: Date;
  portfolio: PortfolioDto;
  comments: CommentDto[];

  @Exclude()
  @ApiHideProperty()
  portfolioId: number;

  constructor(
    partialImage: Partial<Image>,
    partialPorfolio?: Partial<Portfolio>,
  ) {
    super();
    Object.assign(this, partialImage);
    if (partialPorfolio) this.portfolio = new PortfolioDto(partialPorfolio);
  }
}
