import axios from "axios";

import { useEffect, useState } from "react";

import AddDiary, { type AddDiaryCallback } from "./components/AddDiary.tsx";
import Diaries from "./components/Diaries.tsx";
import useNotification from "./components/useNotification.tsx";

// Backend / common types:
import type {
  NonSensitiveDiaryEntry,
  DiaryEntry,
} from "../../../backend/src/types.ts";

interface ZodIssue {
  message: string;
  path: string[];
}

interface ZodErrorResponse {
  error: Array<ZodIssue>;
}

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    axios
      .get<NonSensitiveDiaryEntry[]>("/api/diaries")
      .then((response) => setDiaries(response.data));
  }, []);

  const { notificationComponent, setNotification } = useNotification();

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
        setNotification(parseError(error));
      });
  };

  return (
    <>
      <AddDiary handleAddDiary={handleAddDiary} />
      {notificationComponent}
      <Diaries diaries={diaries} />
    </>
  );
};

export default App;
