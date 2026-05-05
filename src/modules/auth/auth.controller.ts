import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { loginSchema } from './auth.schema';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  login = async (req: Request, res: Response) => {
    const data = loginSchema.parse(req.body);
    const result = await this.authService.login(data);
    
    return res.json(result);
  };
}
