import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

export const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([field, detail]) => [
        field,
        // A cast error message contains internal details, so replace it.
        detail instanceof mongoose.Error.CastError
          ? `${field} is not valid`
          : detail.message,
      ]),
    );
    res.status(400).json({ message: "The data is not valid", errors });
    return;
  }

  // Express sets a 4xx status when it cannot read the request body.
  if (error.status >= 400 && error.status < 500) {
    res.status(error.status).json({ message: "The request could not be read" });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
};
