import { Router } from "express";
import {
  createTeamSchema,
  teamParamsSchema,
  teamQuerySchema,
  updateTeamSchema,
} from "../../application/dto/team.dto";
import { TeamController } from "../controllers/TeamController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validateRequest";

const router = Router();
const controller = new TeamController();

router.use(authenticate);
router.get("/", validateRequest(teamQuerySchema), asyncHandler(controller.index));
router.get("/:id", validateRequest(teamParamsSchema), asyncHandler(controller.show));
router.post(
  "/",
  authorize("ADMIN", "COACH"),
  validateRequest(createTeamSchema),
  asyncHandler(controller.store),
);
router.put(
  "/:id",
  authorize("ADMIN", "COACH"),
  validateRequest(updateTeamSchema),
  asyncHandler(controller.update),
);
router.delete(
  "/:id",
  authorize("ADMIN"),
  validateRequest(teamParamsSchema),
  asyncHandler(controller.destroy),
);

export default router;
