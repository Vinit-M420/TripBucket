import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ZodError, z } from "zod";
import { AppError } from "../utils/AppError.js";
import { HttpStatusCode } from "../schemas/responses.js";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    // Invalid request body: send the first problem as a readable message, plus per-field details
    if (err instanceof ZodError) {
        return res.status(HttpStatusCode.BadRequest).json({
            message: err.issues[0]?.message ?? "Invalid input",
            errors: z.flattenError(err).fieldErrors,
        });
    }
    // Unique index violation, e.g. two signups with the same email at the same moment
    if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
        const field = Object.keys(err.keyValue ?? {})[0] ?? "value";
        return res.status(HttpStatusCode.Conflict).json({ message: `This ${field} is already registered` });
    }
    // A malformed id in the URL (e.g. /content/abc) is the client's mistake, not a server bug
    if (err instanceof mongoose.Error.CastError) {
        return res.status(HttpStatusCode.BadRequest).json({ message: `Invalid ${err.path}` });
    }
    console.error(err);   // unexpected bug: log it, don't leak details
    return res.status(HttpStatusCode.ServerError).json({ message: "Internal server error" });
}
