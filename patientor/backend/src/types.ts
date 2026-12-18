import { z } from "zod";

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

const EntrySchema = z.object({});

// used for validation of new patient data received via HTTP request:
export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: z.enum(["male", "female", "other"]),
  occupation: z.string(),
  entries: z.array(EntrySchema).default([]),
});

export type NewPatient = z.infer<typeof NewPatientSchema>;

export interface Patient extends NewPatient {
  id: string;
}

export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;

export interface ErrorResponse {
  error: string | z.core.$ZodIssue[];
}
