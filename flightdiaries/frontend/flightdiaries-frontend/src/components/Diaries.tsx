import type { NonSensitiveDiaryEntry } from "../../../../backend/src/types.ts";

const Diaries = (props: {
  diaries: Array<NonSensitiveDiaryEntry>;
}): React.JSX.Element => (
  <div>
    <h2>Diary entries</h2>
    <ul>
      {props.diaries.map((diary) => (
        <li key={diary.id}>
          {diary.date}: weather: {diary.weather}, visibility:
          {diary.visibility}
        </li>
      ))}
    </ul>
  </div>
);

export default Diaries;
