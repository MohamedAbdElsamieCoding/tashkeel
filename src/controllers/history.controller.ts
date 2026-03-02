import { Request, Response, NextFunction } from "express";

import { asyncHandler } from "../middlewares/async-handler.js";
import { httpStatusText } from "../utils/http-status-text.js";
import { prisma } from "../config/db.js";

export const getHistory = asyncHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    const userId = req.user!.id;

    const messages = await prisma.message.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
    });

    return res.status(200).json({
      status: httpStatusText.SUCCESS,
      message: "Messages fetched successfully",
      data: {
        messages: messages,
      },
    });
  },
);
