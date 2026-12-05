import axios from "axios";

import { useEffect, useState } from "react";

import AddDiary from "./components/AddDiary.tsx";

// Backend / common types:
import type {
  NonSensitiveDiaryEntry,
  DiaryEntry,
} from "../../../backend/src/types.ts";

// Frontend-only types:
import type { AddDiaryCallback } from "./components/types.ts";

interface ZodIssue {
  message: string;
  path: string[];
}

interface ZodErrorResponse {
  error: Array<ZodIssue>;
}

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  useEffect(() => {
    axios
      .get<NonSensitiveDiaryEntry[]>("/api/diaries")
      .then((response) => setDiaries(response.data));
  }, []);

  const parseError = (error: unknown): string[] => {
    let result = ["Unknown error"];
    if (axios.isAxiosError<ZodErrorResponse>(error) && error.response != null) {
      return error.response.data.error.map(
        (issue) => `${issue.path}: ${issue.message}`,
      );
    }
    if (error instanceof Error && error.message != null) {
      return [error.message];
    }
    return result;
  };

  const handleAddDiary: AddDiaryCallback = (
    date: string,
    weather: string,
    visibility: string,
    comment: string,
  ) => {
    axios
      .post<DiaryEntry>("/api/diaries", {
        weather: weather,
        visibility: visibility,
        date: date,
        comment: comment,
      })
      .then((response) => setDiaries(diaries.concat(response.data)))
      .catch((error) => {
        displayErrors(parseError(error));
      });
  };

  const displayErrors = (input: string[]): void => {
    setErrorMessages(input);
    setTimeout(() => {
      setErrorMessages([]);
    }, 5000);
  };

  return (
    <>
      <AddDiary handleAddDiary={handleAddDiary} />
      {errorMessages.map((errorMessage) => (
        <p style={{ color: "red" }}>{errorMessage}</p>
      ))}
      <h2>Diary entries</h2>
      <ul>
        {diaries.map((diary) => (
          <li key={diary.id}>
            {diary.date}: weather: {diary.weather}, visibility:
            {diary.visibility}
          </li>
        ))}
      </ul>
    </>
  );
};

export default App;
