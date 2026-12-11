import React, { useState } from "react";
import { Visibility, Weather } from "../../../../backend/src/types";

export type AddDiaryCallback = (
  date: string,
  weather: string,
  visibility: string,
  comment: string,
) => Promise<boolean>;

const AddDiary = (props: {
  handleAddDiary: AddDiaryCallback;
}): React.JSX.Element => {
  const [date, setDate] = useState<string>("");
  const [weather, setWeather] = useState<string>("");
  const [visibility, setVisibility] = useState<string>("");
  const [comment, setComment] = useState<string>("");

  const onSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    props.handleAddDiary(date, weather, visibility, comment).then((success) => {
      if (success) {
        setDate("");
        setWeather("");
        setVisibility("");
        setComment("");
      }
    });
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Add new entry</h2>
      <div>
        <label>
          date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required={true}
          ></input>
        </label>
      </div>
      <div>
        weather:{" "}
        {Object.values(Weather).map((element) => (
          <label key={element}>
            {element}
            <input
              type="radio"
              name="weather"
              value={element}
              checked={weather === element}
              onChange={(event) => setWeather(event.target.value)}
              required={true}
            />
          </label>
        ))}
      </div>
      <div>
        visibility:{" "}
        {Object.values(Visibility).map((element) => (
          <label key={element}>
            {element}
            <input
              type="radio"
              name="visibility"
              value={element}
              checked={visibility === element}
              onChange={(event) => setVisibility(event.target.value)}
              required={true}
            />
          </label>
        ))}
      </div>
      <div>
        <label>
          comment
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          ></input>
        </label>
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

export default AddDiary;
