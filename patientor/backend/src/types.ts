import { z } from "zod";

const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.optional(z.string()),
});

const BaseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.optional(z.array(DiagnosisSchema.shape.code)),
});

const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3,
} as const;

const HealthCheckRatingSchema = z.enum(HealthCheckRating);

const HealthCheckEntrySchema = BaseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: HealthCheckRatingSchema,
});

const HospitalEntrySchema = BaseEntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: z.object({
    date: z.iso.date(),
    criteria: z.string(),
  }),
});

const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: z.optional(
    z.object({
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }),
  ),
});

const EntrySchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema,
  HospitalEntrySchema,
  OccupationalHealthcareEntrySchema,
]);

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
