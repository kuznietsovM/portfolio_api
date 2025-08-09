import { Injectable } from '@nestjs/common';
import * as path from 'node:path';
import * as fsPromises from 'fs/promises';
import { UPLOADS_DIRECTORY } from './files.constants';
import { randomUUID } from 'crypto';
import { FilesServiceInterface } from './interfaces/files-service.interface';

@Injectable()
export class FilesService implements FilesServiceInterface {
  async upload(file: Express.Multer.File, filePath: string): Promise<string> {
    const uploadsPath = this.fullPath(filePath);

    await fsPromises.mkdir(uploadsPath, { recursive: true });
    const fileName = randomUUID() + path.extname(file.originalname);

    await fsPromises.writeFile(path.join(uploadsPath, fileName), file.buffer);

    return fileName;
  }

  async delete(filePath: string): Promise<void> {
    const fullFilePath = this.fullPath(filePath);
    await fsPromises.rm(fullFilePath, { recursive: true });
  }

  private fullPath(filePath: string): string {
    return path.join(process.cwd(), UPLOADS_DIRECTORY, filePath);
  }
}
