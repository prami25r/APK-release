import { appError } from "./appError";

export class NotFoundError extends appError {
  constructor(message = "Not found") {
    super(message, 404);
  }
}
