import axios from "axios";
import {
  type Patient,
  type PatientFormValues,
  type Entry,
  type NewEntry,
  ZodErrorSchema,
} from "../types.ts";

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

export type ServiceReturnValue<T> =
  | {
      success: true;
      data: T;
      errorMessage: null;
    }
  | {
      success: false;
      data: null;
      errorMessage: string;
    };

const addEntry = async (
  patientId: string,
  newEntry: NewEntry,
): Promise<ServiceReturnValue<Entry>> => {
  try {
    const response = await axios.post<Entry>(
      `${apiBaseUrl}/patients/${patientId}/entries`,
      newEntry,
    );
    return { success: true, data: response.data, errorMessage: null };
  } catch (error) {
    let errorMessage = "unknown error";
    if (typeof error === "string" || error instanceof String) {
      errorMessage = String(error);
    } else if (axios.isAxiosError(error)) {
      const parseResult = ZodErrorSchema.safeParse(error.response?.data);
      if (parseResult.success) {
        errorMessage = parseResult.data.error
          .map((curr) => `${curr.path.join(".")}: ${curr.message}`)
          .join("\n");
      } else {
        errorMessage = error.message;
      }
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    return { success: false, data: null, errorMessage };
  }
};

export default {
  getAll,
  getById,
  create,
  addEntry,
};
