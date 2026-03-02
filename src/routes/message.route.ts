import { Router } from "express";
import { protect } from "../middlewares/protect";
import { generate } from "../controllers/message.controller";

const router = Router();

router.route("/generate").post(protect, generate);

export default router;
