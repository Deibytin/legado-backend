import { Router } from "express";
import authRoutes from "./auth.routes";
import dashboardRoutes from "./dashboard.routes";
import playerRoutes from "./player.routes";
import teamRoutes from "./team.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/teams", teamRoutes);
router.use("/players", playerRoutes);

export default router;
