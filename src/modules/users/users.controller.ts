import { Request, Response } from 'express';
import { UsersService } from './users.service';
import { createUserSchema } from './users.schema';

export class UsersController {
  private usersService: UsersService;

  constructor() {
    this.usersService = new UsersService();
  }

  create = async (req: Request, res: Response) => {
    const data = createUserSchema.parse(req.body);
    const user = await this.usersService.createUser(data);
    
    return res.status(201).json(user);
  };

  getAll = async (_req: Request, res: Response) => {
    const users = await this.usersService.getAllUsers();
    
    return res.json(users);
  };
}
