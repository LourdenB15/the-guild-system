import authRoute from "./auth.route.js";
import questRoute from "./quest.route.js";
import { Router } from "express";

const router = Router();

router.use("/auth", authRoute);
router.use("/quests", questRoute);

export default router;
