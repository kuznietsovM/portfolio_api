import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { FILES_SERVICE, UPLOADS_DIRECTORY } from './files.constants';
import { FilesService } from './files.service';

@Module({
  imports: [
    MulterModule.register({
      dest: './' + UPLOADS_DIRECTORY,
    }),
  ],
  providers: [
    {
      provide: FILES_SERVICE,
      useClass: FilesService,
    },
  ],
  exports: [FILES_SERVICE],
})
export class FilesModule {}
