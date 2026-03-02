import { Router } from "express";
import { protect } from "../middlewares/protect.js";
import { upload } from "../controllers/upload.controller.js";
import { upload as multerUpload } from "../config/multer.js";

const router = Router();

router.route("/upload").post(protect, multerUpload.single("file"), upload);

export default router;
