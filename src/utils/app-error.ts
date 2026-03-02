import { httpStatusText } from "./http-status-text";

export class AppError extends Error {
  constructor(
    public message: string,
    public statusText: httpStatusText,
    public statusCode: number,
  ) {
    super(message);
    this.statusText = statusText;
    this.statusCode = statusCode;
  }
}
