"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const RegisterUserUseCase_1 = require("../../application/use-cases/auth/RegisterUserUseCase");
const PrismaUserRepository_1 = require("../../infrastructure/repositories/PrismaUserRepository");
const userRepository = new PrismaUserRepository_1.PrismaUserRepository();
const registerUser = new RegisterUserUseCase_1.RegisterUserUseCase(userRepository);
const loginUser = new RegisterUserUseCase_1.LoginUserUseCase(userRepository);
class AuthController {
    async register(req, res) {
        const result = await registerUser.execute(req.body);
        res.status(201).json(result);
    }
    async login(req, res) {
        const result = await loginUser.execute(req.body);
        res.status(200).json(result);
    }
}
exports.AuthController = AuthController;
