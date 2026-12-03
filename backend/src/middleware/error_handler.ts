import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError.js";
import { HttpStatusCode } from "../schemas/responses.js";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    // A malformed id in the URL (e.g. /content/abc) is the client's mistake, not a server bug
    if (err instanceof mongoose.Error.CastError) {
        return res.status(HttpStatusCode.BadRequest).json({ message: `Invalid ${err.path}` });
    }
    console.error(err);   // unexpected bug: log it, don't leak details
    return res.status(HttpStatusCode.ServerError).json({ message: "Internal server error" });
}
