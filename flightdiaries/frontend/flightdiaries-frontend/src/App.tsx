import axios from "axios";

import { useEffect, useState } from "react";

import { type NonSensitiveDiaryEntry } from "../../../backend/src/types.ts";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    axios
      .get<NonSensitiveDiaryEntry[]>("/api/diaries")
      .then((response) => setDiaries(response.data));
  }, []);

  return (
    <ul>
      {diaries.map((diary) => (
        <li key={diary.id}>
          {diary.date}: weather: {diary.weather}, visibility: {diary.visibility}
        </li>
      ))}
    </ul>
  );
};

export default App;
