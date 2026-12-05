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

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    axios
      .get<NonSensitiveDiaryEntry[]>("/api/diaries")
      .then((response) => setDiaries(response.data));
  }, []);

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
      .then((response) => setDiaries(diaries.concat(response.data)));
  };

  return (
    <>
      <AddDiary handleAddDiary={handleAddDiary} />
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
