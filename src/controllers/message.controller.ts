import axios from "axios";
import { Request, Response, NextFunction } from "express";

import { asyncHandler } from "../middlewares/async-handler.js";
import { AppError } from "../utils/app-error.js";
import { httpStatusText } from "../utils/http-status-text.js";
import { prisma } from "../config/db.js";

export const generate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { messages } = req.body;
    if (!messages)
      return next(
        new AppError("Messages not found", httpStatusText.ERROR, 404),
      );
    const userId = req.user!.id;

    const aiResponse = await axios.post(
      process.env.AI_GATEWAY_URL || "",
      {
        messages,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
        },
      },
    );
    const assistantReply = aiResponse.data.reply;

    await prisma.message.create({
      data: {
        userId,
        role: "USER",
        content: messages[messages.length - 1].content,
      },
    });

    await prisma.message.create({
      data: {
        userId,
        role: "ASSISTANT",
        content: assistantReply,
      },
    });

    return res.status(200).json({
      status: httpStatusText.SUCCESS,
      message: "Message sent successfully",
      data: { reply: assistantReply },
    });
  },
);
