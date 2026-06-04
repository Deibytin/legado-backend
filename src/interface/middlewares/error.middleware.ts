import { NextFunction, Request, Response } from "express";
import { AppError } from "../../application/errors/AppError";

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      message: error.message,
      details: error.details,
    });
    return;
  }

  res.status(500).json({
    message: "Internal server error",
  });
};
