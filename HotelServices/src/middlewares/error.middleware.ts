import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/app.error.js";

export const genericErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log(err);
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  res.status(statusCode).json({
    success: "false",
    error: `${err.message} ${err.name}`,
  });
};
