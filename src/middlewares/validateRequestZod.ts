import { NextFunction, Request, Response } from "express";
import { z } from "zod";

export const validateRequestByZod = (Schema: z.ZodType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await Schema.safeParseAsync(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: result.error.issues[0]?.message ?? "Validation Failed",
        error: z.flattenError(result.error),
      });
      return;
    }

    req.body = result.data;
    next();
  };
};
