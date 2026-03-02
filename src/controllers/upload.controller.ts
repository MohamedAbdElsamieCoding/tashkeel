import { Request, Response, NextFunction } from "express";
import { asyncHandler } from "../middlewares/async-handler.js";
import { AppError } from "../utils/app-error.js";
import { httpStatusText } from "../utils/http-status-text.js";
import { prisma } from "../config/db.js";

export const upload = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.file)
      return next(new AppError("No file uploaded", httpStatusText.ERROR, 404));
    const userId = req.user!.id;

    const fileRecord = await prisma.file.create({
      data: { userId, fileName: req.file.filename },
    });

    res.status(201).json({
      status: httpStatusText.SUCCESS,
      message: "File uploaded successfully",
      data: {
        file: fileRecord,
      },
    });
  },
);
