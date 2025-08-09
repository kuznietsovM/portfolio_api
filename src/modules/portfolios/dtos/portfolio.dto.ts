import { Exclude, Expose } from 'class-transformer';
import { CreatePortfolioDto } from './create-portfolio.dto';
import { Portfolio } from '../portfolio.model';
import { ApiHideProperty } from '@nestjs/swagger';

export class PortfolioDto extends CreatePortfolioDto {
  id: number;

  @ApiHideProperty()
  @Exclude()
  userId: number;

  constructor(partial: Partial<Portfolio>) {
    super();
    Object.assign(this, partial);
  }
}
