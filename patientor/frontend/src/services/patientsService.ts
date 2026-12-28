import axios from "axios";
import type { Patient, PatientFormValues, Entry, NewEntry } from "../types.ts";

import { apiBaseUrl } from "../constants";

const getAll = async () => {
  const { data } = await axios.get<Patient[]>(`${apiBaseUrl}/patients`);

  return data;
};

const getById = async (id: string) => {
  const { data } = await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`);
  return data;
};

const create = async (object: PatientFormValues) => {
  const { data } = await axios.post<Patient>(`${apiBaseUrl}/patients`, object);

  return data;
};

const addEntry = async (
  patientId: string,
  newEntry: NewEntry,
): Promise<Entry> => {
  return (
    await axios.post<Entry>(
      `${apiBaseUrl}/patients/${patientId}/entries`,
      newEntry,
    )
  ).data;
};

export default {
  getAll,
  getById,
  create,
  addEntry,
};
