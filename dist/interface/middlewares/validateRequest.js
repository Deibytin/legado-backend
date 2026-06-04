"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatZodError = exports.validateRequest = void 0;
const validateRequest = (schema) => (req, res, next) => {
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
        req.params = result.data.params;
    }
    if (result.data.query !== undefined) {
        req.query = result.data.query;
    }
    next();
};
exports.validateRequest = validateRequest;
const formatZodError = (error) => error.errors.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
}));
exports.formatZodError = formatZodError;
