import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();
const controller = new DashboardController();

router.get("/", authenticate, asyncHandler(controller.index));

export default router;
