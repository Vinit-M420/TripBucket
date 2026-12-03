import { HttpStatusCode } from "../schemas/responses.js";

export class AppError extends Error {
  constructor(public statusCode: HttpStatusCode, message: string) {
    super(message);
    this.name = "AppError";
  }
}