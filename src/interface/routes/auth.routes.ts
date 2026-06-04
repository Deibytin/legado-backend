import { Router } from "express";
import { loginSchema, registerSchema } from "../../application/dto/auth.dto";
import { AuthController } from "../controllers/AuthController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { validateRequest } from "../middlewares/validateRequest";

const router = Router();
const controller = new AuthController();

router.post("/register", validateRequest(registerSchema), asyncHandler(controller.register));
router.post("/login", validateRequest(loginSchema), asyncHandler(controller.login));

export default router;
