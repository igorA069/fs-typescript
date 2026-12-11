import { useEffect, useState } from "react";

// Backend / common types:
import type {
  NonSensitiveDiaryEntry,
  NewDiaryEntry,
} from "../../../backend/src/types.ts";
import { getDiaries, addDiary } from "./services/diaryService.ts";

import AddDiary, { type AddDiaryCallback } from "./components/AddDiary.tsx";
import Diaries from "./components/Diaries.tsx";
import useNotification from "./components/useNotification.tsx";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    getDiaries().then((result) => {
      if (result.success) {
        setDiaries(result.data);
      } else {
        setNotification(result.error);
      }
    });
  }, []);

  const { notificationComponent, setNotification } = useNotification();

  const handleAddDiary: AddDiaryCallback = async (
    newDiary: NewDiaryEntry,
  ): Promise<boolean> => {
    const result = await addDiary(newDiary);
    if (result.success) {
      setDiaries(diaries.concat(result.data));
      return true;
    } else {
      setNotification(result.error);
      return false;
    }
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
