import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.log(err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
