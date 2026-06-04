"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUserUseCase = exports.RegisterUserUseCase = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../../config/env");
const AppError_1 = require("../../errors/AppError");
const toAuthUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
});
const signToken = (user) => jsonwebtoken_1.default.sign({ sub: user.id, role: user.role, email: user.email }, env_1.env.jwtSecret, {
    expiresIn: env_1.env.jwtExpiresIn,
});
class RegisterUserUseCase {
    users;
    constructor(users) {
        this.users = users;
    }
    async execute(input) {
        const existingUser = await this.users.findByEmail(input.email);
        if (existingUser) {
            throw new AppError_1.AppError("Email is already registered", 409);
        }
        const password = await bcryptjs_1.default.hash(input.password, 10);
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
exports.RegisterUserUseCase = RegisterUserUseCase;
class LoginUserUseCase {
    users;
    constructor(users) {
        this.users = users;
    }
    async execute(input) {
        const user = await this.users.findByEmail(input.email.toLowerCase());
        if (!user) {
            throw new AppError_1.AppError("Invalid email or password", 401);
        }
        const isPasswordValid = await bcryptjs_1.default.compare(input.password, user.password);
        if (!isPasswordValid) {
            throw new AppError_1.AppError("Invalid email or password", 401);
        }
        const authUser = toAuthUser(user);
        return {
            user: authUser,
            token: signToken(authUser),
        };
    }
}
exports.LoginUserUseCase = LoginUserUseCase;
