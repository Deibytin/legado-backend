import { Role, User } from "../entities/User";

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface UserRepository {
  create(input: CreateUserInput): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  countByRole(role: Role): Promise<number>;
}
