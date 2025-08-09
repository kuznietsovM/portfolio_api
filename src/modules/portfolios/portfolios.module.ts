import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Portfolio } from './portfolio.model';
import { PortfoliosController } from './portfolios.controller';
import {
  PORTFOLIOS_REPOSITORY,
  PORTFOLIOS_SERVICE,
} from './portfolios.constants';
import { PortfoliosService } from './porfolios.service';
import { PortfoliosRepository } from './portfolios.repository';
import { FilesModule } from 'src/modules/files/files.module';

@Module({
  imports: [SequelizeModule.forFeature([Portfolio]), FilesModule],
  controllers: [PortfoliosController],
  providers: [
    {
      provide: PORTFOLIOS_SERVICE,
      useClass: PortfoliosService,
    },
    {
      provide: PORTFOLIOS_REPOSITORY,
      useClass: PortfoliosRepository,
    },
  ],
  exports: [PORTFOLIOS_SERVICE],
})
export class PortfoliosModule {}
