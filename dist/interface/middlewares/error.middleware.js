"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../../application/errors/AppError");
const errorHandler = (error, _req, res, _next) => {
    if (error instanceof AppError_1.AppError) {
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
exports.errorHandler = errorHandler;
