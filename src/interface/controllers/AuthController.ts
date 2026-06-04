import { Request, Response } from "express";
import {
  LoginUserUseCase,
  RegisterUserUseCase,
} from "../../application/use-cases/auth/RegisterUserUseCase";
import { LoginDTO, RegisterDTO } from "../../application/dto/auth.dto";
import { PrismaUserRepository } from "../../infrastructure/repositories/PrismaUserRepository";

const userRepository = new PrismaUserRepository();
const registerUser = new RegisterUserUseCase(userRepository);
const loginUser = new LoginUserUseCase(userRepository);

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const result = await registerUser.execute(req.body as RegisterDTO);
    res.status(201).json(result);
  }

  async login(req: Request, res: Response): Promise<void> {
    const result = await loginUser.execute(req.body as LoginDTO);
    res.status(200).json(result);
  }
}
