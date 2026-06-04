import { Router } from "express";
import {
  createPlayerSchema,
  playerParamsSchema,
  playerQuerySchema,
  updatePlayerSchema,
} from "../../application/dto/player.dto";
import { PlayerController } from "../controllers/PlayerController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validateRequest";

const router = Router();
const controller = new PlayerController();

router.use(authenticate);
router.get("/", validateRequest(playerQuerySchema), asyncHandler(controller.index));
router.get("/:id", validateRequest(playerParamsSchema), asyncHandler(controller.show));
router.post(
  "/",
  authorize("ADMIN", "COACH"),
  validateRequest(createPlayerSchema),
  asyncHandler(controller.store),
);
router.put(
  "/:id",
  authorize("ADMIN", "COACH"),
  validateRequest(updatePlayerSchema),
  asyncHandler(controller.update),
);
router.delete(
  "/:id",
  authorize("ADMIN"),
  validateRequest(playerParamsSchema),
  asyncHandler(controller.destroy),
);

export default router;
