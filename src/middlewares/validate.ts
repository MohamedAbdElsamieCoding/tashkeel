import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";

export const validate =
  <T>(schema: ZodType<T>) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Validation Error",
        errors: result.error,
      });
      return;
    }

    next();
  };
