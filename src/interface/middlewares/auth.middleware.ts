import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../../config/env";
import { Role } from "../../domain/entities/User";

interface AccessTokenPayload extends JwtPayload {
  sub: string;
  email: string;
  role: Role;
}

const isAccessTokenPayload = (payload: string | JwtPayload): payload is AccessTokenPayload =>
  typeof payload !== "string" &&
  typeof payload.sub === "string" &&
  typeof payload.email === "string" &&
  (payload.role === "ADMIN" || payload.role === "COACH" || payload.role === "PLAYER");

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Authentication token is required" });
    return;
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = jwt.verify(token, env.jwtSecret);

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
  } catch {
    res.status(401).json({ message: "Invalid authentication token" });
  }
};

export const authorize =
  (...roles: Role[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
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
