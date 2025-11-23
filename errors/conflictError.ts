import { appError } from "./appError";

export class ConflictError extends appError {
  constructor(message = "Conflict") {
    super(message, 409);
  }
}
