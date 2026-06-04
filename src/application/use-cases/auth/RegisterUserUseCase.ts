import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../../../config/env";
import { LoginDTO, RegisterDTO } from "../../dto/auth.dto";
import { AppError } from "../../errors/AppError";
import { UserRepository } from "../../../domain/repositories/UserRepository";
import { Role, User } from "../../../domain/entities/User";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

const toAuthUser = (user: User): AuthUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

const signToken = (user: AuthUser): string =>
  jwt.sign({ sub: user.id, role: user.role, email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  });

export class RegisterUserUseCase {
  constructor(private readonly users: UserRepository) {}

  async execute(input: RegisterDTO): Promise<AuthResponse> {
    const existingUser = await this.users.findByEmail(input.email);

    if (existingUser) {
      throw new AppError("Email is already registered", 409);
    }

    const password = await bcrypt.hash(input.password, 10);
    const user = await this.users.create({
      name: input.name,
      email: input.email.toLowerCase(),
      password,
      role: input.role,
    });
    const authUser = toAuthUser(user);

    return {
      user: authUser,
      token: signToken(authUser),
    };
  }
}

export class LoginUserUseCase {
  constructor(private readonly users: UserRepository) {}

  async execute(input: LoginDTO): Promise<AuthResponse> {
    const user = await this.users.findByEmail(input.email.toLowerCase());

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const authUser = toAuthUser(user);

    return {
      user: authUser,
      token: signToken(authUser),
    };
  }
}
