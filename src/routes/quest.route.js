import * as questController from "../controllers/quest.controller.js";
import { Router } from "express";
import { authenticate } from "../middleware/authenticate.middleware.js";

const router = Router();

router.get("/", authenticate, questController.getAvailableQuests);

export default router;
