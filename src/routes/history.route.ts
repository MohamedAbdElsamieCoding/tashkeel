import { Router } from "express";
import { protect } from "../middlewares/protect";
import { getHistory } from "../controllers/history.controller";

const router = Router();

router.route("/history").get(protect, getHistory);

export default router;
