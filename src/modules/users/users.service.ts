import { AppError } from '../../middlewares/errorHandler';
import { UsersRepository } from './users.repository';
import { CreateUserDTO } from './users.schema';
import bcrypt from 'bcrypt';

export class UsersService {
  private usersRepository: UsersRepository;

  constructor() {
    this.usersRepository = new UsersRepository();
  }

  async createUser(data: CreateUserDTO) {
    const emailExists = await this.usersRepository.findByEmail(data.email);

    if (emailExists) {
      throw new AppError('Email already in use', 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.usersRepository.create({
      ...data,
      password: hashedPassword,
    });

    // Retorna sem a senha
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async getAllUsers() {
    return this.usersRepository.findAll();
  }
}
