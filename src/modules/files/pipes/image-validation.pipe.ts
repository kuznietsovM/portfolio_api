import {
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
} from '@nestjs/common';

export const ImageValidationPipe = new ParseFilePipe({
  validators: [
    new MaxFileSizeValidator({ maxSize: 1000000 }),
    new FileTypeValidator({
      fileType: 'image/jpeg|image/jpg|image/png|image/svg|image/webp',
    }),
  ],
});
