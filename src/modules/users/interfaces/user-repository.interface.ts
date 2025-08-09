import { User } from '../user.model';
import { CreateUser } from '../types/create-user.type';

export interface UsersRepositoryInterface {
  create(data: CreateUser): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: number): Promise<User | null>;
  delete(id: number): Promise<void>;
}
