import { appError } from "./appError";

export class BadRequestError extends appError {
  constructor(message = "Bad Request") {
    super(message, 400);
  }
}
