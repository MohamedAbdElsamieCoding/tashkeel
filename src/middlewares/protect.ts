import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/app-error";
import { httpStatusText } from "../utils/http-status-text";
import { prisma } from "../config/db";

export interface JwtPayload {
  id: string;
}

export const protect = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeaders = req.headers.authorization;
    if (!authHeaders || !authHeaders.startsWith("Bearer"))
      return next(new AppError("Not authorized", httpStatusText.FAIL, 403));

    const token = authHeaders.split(" ")[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_KEY || "fallback_secret",
    ) as JwtPayload;

    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user)
      return next(
        new AppError("User no longer exists", httpStatusText.FAIL, 401),
      );

    req.user = user;
    next();
  } catch (error) {
    next(new AppError("Invalid or expired token", httpStatusText.FAIL, 401));
  }
};
