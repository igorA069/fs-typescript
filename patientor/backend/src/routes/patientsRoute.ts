import express from "express";
import type { Request, Response } from "express";

import {
  newPatientParser,
  newPatientEntryParser,
  errorHandler,
} from "../middleware/patientsMiddleware.ts";

import type {
  NewPatient,
  Patient,
  NonSensitivePatient,
  ErrorResponse,
  NewEntry,
  Entry,
} from "../types.ts";

import patientsService from "../services/patientsService.ts";

const router = express.Router();

router.get("/", (_req, res: Response<Array<NonSensitivePatient>>) => {
  res.send(patientsService.getNonSensitiveEntries());
});

router.post(
  "/",
  newPatientParser,
  (
    req: Request<unknown, unknown, NewPatient>,
    res: Response<Patient | ErrorResponse>,
  ) => {
    const result = patientsService.add(req.body);
    res.json(result);
  },
);

router.get("/:id", (req, res: Response<Patient>) => {
  res.json(patientsService.getPatient(req.params.id));
});

router.post(
  "/:id/entries",
  newPatientEntryParser,
  (
    req: Request<{ id: string }, unknown, NewEntry>,
    res: Response<Entry | ErrorResponse>,
  ) => {
    const patientId = req.params.id;
    const result = patientsService.addEntryForPatient(patientId, req.body);
    if (result != null) {
      res.json(result);
    } else {
      res.status(400).json({ error: `invalid id ${String(patientId)}` });
    }
  },
);

router.use(errorHandler);

export default router;
