import { NextFunction, Request, Response } from "express";
import { ZodError, ZodType } from "zod";

interface RequestValidationData {
  body?: unknown;
  params?: unknown;
  query?: unknown;
}

export const validateRequest =
  (schema: ZodType<RequestValidationData>) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errors = result.error.errors.map((error) => ({
        path: error.path.join("."),
        message: error.message,
      }));

      res.status(400).json({
        message: "Validation error",
        errors,
      });
      return;
    }

    if (result.data.body !== undefined) {
      req.body = result.data.body;
    }

    if (result.data.params !== undefined) {
      req.params = result.data.params as Request["params"];
    }

    if (result.data.query !== undefined) {
      req.query = result.data.query as Request["query"];
    }

    next();
  };

export const formatZodError = (error: ZodError): unknown =>
  error.errors.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
