import { z } from "zod";

const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.optional(z.string()),
});

export type Diagnosis = z.infer<typeof DiagnosisSchema>;

const BaseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.optional(z.array(DiagnosisSchema.shape.code)),
});

export const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3,
} as const;

const HealthCheckRatingSchema = z.enum(HealthCheckRating);

export type HealthCheckRating = z.infer<typeof HealthCheckRatingSchema>;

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

export type Entry = z.infer<typeof EntrySchema>;

type DiscriminativeUnionOmit<T, K extends keyof T> = T extends unknown
  ? Omit<T, K>
  : never;

export type NewEntry = DiscriminativeUnionOmit<Entry, "id">;

export const Gender = {
  Male: "male",
  Female: "female",
  Other: "other",
} as const;

const GenderSchema = z.enum(Gender);

export type Gender = z.infer<typeof GenderSchema>;

// used for validation of new patient data received via HTTP request:
export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: GenderSchema,
  occupation: z.string(),
  entries: z.array(EntrySchema).default([]),
});

export type NewPatient = z.infer<typeof NewPatientSchema>;

export interface Patient extends NewPatient {
  id: string;
}

export type PatientFormValues = Omit<Patient, "id" | "entries">;

export const ZodErrorSchema = z.object({
  error: z.array(z.object({ message: z.string(), path: z.array(z.string()) })),
});
