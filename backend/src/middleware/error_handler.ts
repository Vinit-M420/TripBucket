import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { HttpStatusCode } from "../schemas/responses.js";

export function errorHandler(err:unknown, _req: Request, res:Response, _next: NextFunction){
    if (err instanceof AppError){
        return res.status(err.statusCode).json({ message: err.message})
    }
    console.error(err);   // unexpected bug: log it, don't leak details
    return res.status(HttpStatusCode.ServerError).json({ message: "Internal server error" });
}