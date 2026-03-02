import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { asyncHandler } from "../middlewares/async-handler.js";
import { httpStatusText } from "../utils/http-status-text.js";
import { AppError } from "../utils/app-error.js";
import { prisma } from "../config/db.js";
import { loginDTO, registerDTO } from "../validations/auth.validation.js";

export const register = asyncHandler(
  async (
    req: Request<{}, {}, registerDTO>,
    res: Response,
    next: NextFunction,
  ) => {
    const { userName, email, password } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser)
      return next(
        new AppError("User already exists", httpStatusText.ERROR, 400),
      );

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { userName, email, password: hashedPassword },
    });
    const accessToken = jwt.sign(
      user.id,
      process.env.JWT_ACCESS_KEY || "fallback_secret",
    );
    const refreshToken = jwt.sign(
      user.id,
      process.env.JWT_REFRESH_KEY || "fallback_secret",
    );
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 14 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    res.status(201).json({
      status: httpStatusText.SUCCESS,
      message: "User created successfully",
      data: {
        accessToken: accessToken,
      },
    });
  },
);

export const login = asyncHandler(
  async (req: Request<{}, {}, loginDTO>, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
      return next(
        new AppError("Invalid email or password", httpStatusText.FAIL, 400),
      );
    const isValidate = await bcrypt.compare(password, user.password);
    if (!isValidate)
      return next(
        new AppError("Invalid email or password", httpStatusText.FAIL, 400),
      );

    const accessToken = jwt.sign(
      user.id,
      process.env.JWT_ACCESS_KEY || "fallback_secret",
    );
    const refreshToken = jwt.sign(
      user.id,
      process.env.JWT_REFRESH_KEY || "fallback_secret",
    );

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 14 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({
      status: httpStatusText.SUCCESS,
      message: "login successfully",
      data: {
        accessToken: accessToken,
      },
    });
  },
);
