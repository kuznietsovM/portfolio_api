import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UsersServiceInterface } from './interfaces/user-service.interface';
import { USERS_REPOSITORY } from './users.constants';
import { UsersRepositoryInterface } from './interfaces/user-repository.interface';
import { FILES_SERVICE } from 'src/modules/files/files.constants';
import { FilesServiceInterface } from 'src/modules/files/interfaces/files-service.interface';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class UsersService implements UsersServiceInterface {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: UsersRepositoryInterface,
    @Inject(FILES_SERVICE) private readonly filesService: FilesServiceInterface,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(UsersService.name);
  }

  async delete(id: number): Promise<void> {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException(`User is not found.`);

    await this.usersRepository.delete(id);
    this.filesService.delete(`/${id}`).catch((e) => this.logger.warn(e));
  }
}
