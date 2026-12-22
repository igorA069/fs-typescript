import type { Request, Response, NextFunction } from "express";

import { z } from "zod";

import { NewEntrySchema, NewPatientSchema } from "../types.ts";

export const newPatientParser = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (e) {
    next(e);
  }
};

export const newPatientEntryParser = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const parseResult = NewEntrySchema.safeParse(req.body);
  if (parseResult.success) {
    req.body = parseResult.data;
    next();
  } else {
    next(parseResult.error);
  }
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof z.ZodError) {
    res.status(400).json({ error: err.issues });
  } else {
    next(err);
  }
};
