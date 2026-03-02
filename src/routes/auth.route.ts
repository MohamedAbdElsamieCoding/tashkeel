import { Router } from "express";
import { validate } from "../middlewares/validate";
import { login, register } from "../controllers/auth.controller";
import { loginSchema, registerSchema } from "../validations/auth.validation";

const router = Router();

router.route("/register").post(validate(registerSchema), register);
router.route("/login").post(validate(loginSchema), login);

export default router;
