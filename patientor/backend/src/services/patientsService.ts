import type {
  Patient,
  NonSensitivePatient,
  NewPatient,
  NewEntry,
  Entry,
} from "../types.ts";
import { v1 as uuid1 } from "uuid";

import patients from "../../data/patients.ts";

const getEntries = (): Array<Patient> => {
  return patients;
};

const getNonSensitiveEntries = (): Array<NonSensitivePatient> => {
  return patients.map((patient) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { ssn, entries, ...rest } = patient;
    return rest;
  });
};

const add = (patient: NewPatient): Patient => {
  const newPatient: Patient = { ...patient, id: uuid1() };
  patients.push(newPatient);
  return newPatient;
};

const addEntryForPatient = (
  patientId: string,
  entry: NewEntry,
): Entry | null => {
  const lookupResult = patients.find((patient) => patient.id === patientId);
  if (lookupResult != null) {
    const newEntryWithId = { ...entry, id: uuid1() };
    lookupResult.entries = lookupResult.entries.concat(newEntryWithId);
    return newEntryWithId;
  } else {
    return null;
  }
};

const getPatient = (id: string): Patient | undefined => {
  const lookupResult = patients.find((patient) => patient.id === id);
  return lookupResult;
};

export default {
  getEntries,
  getNonSensitiveEntries,
  getPatient,
  add,
  addEntryForPatient,
};
