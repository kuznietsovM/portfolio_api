import { Injectable } from '@nestjs/common';
import { UsersRepositoryInterface } from './interfaces/user-repository.interface';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import { CreateUser } from './types/create-user.type';

@Injectable()
export class UsersRepository implements UsersRepositoryInterface {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async create(data: CreateUser): Promise<User> {
    return this.userModel.create(data);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({
      where: { email },
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.userModel.findOne({
      where: { id },
    });
  }

  async delete(id: number): Promise<void> {
    await this.userModel.destroy({
      where: { id },
    });
  }
}
