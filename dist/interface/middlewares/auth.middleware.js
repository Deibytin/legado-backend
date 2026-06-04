"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../config/env");
const isAccessTokenPayload = (payload) => typeof payload !== "string" &&
    typeof payload.sub === "string" &&
    typeof payload.email === "string" &&
    (payload.role === "ADMIN" || payload.role === "COACH" || payload.role === "PLAYER");
const authenticate = (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
        res.status(401).json({ message: "Authentication token is required" });
        return;
    }
    const token = authorization.replace("Bearer ", "");
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.jwtSecret);
        if (!isAccessTokenPayload(payload)) {
            res.status(401).json({ message: "Invalid authentication token" });
            return;
        }
        req.user = {
            id: payload.sub,
            email: payload.email,
            role: payload.role,
        };
        next();
    }
    catch {
        res.status(401).json({ message: "Invalid authentication token" });
    }
};
exports.authenticate = authenticate;
const authorize = (...roles) => (req, res, next) => {
    if (!req.user) {
        res.status(401).json({ message: "Authentication token is required" });
        return;
    }
    if (!roles.includes(req.user.role)) {
        res.status(403).json({ message: "You do not have permission to access this resource" });
        return;
    }
    next();
};
exports.authorize = authorize;
