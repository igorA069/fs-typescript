import React, { useState } from "react";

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
            value={date}
            onChange={(event) => setDate(event.target.value)}
          ></input>
        </label>
      </div>
      <div>
        <label>
          weather
          <input
            value={weather}
            onChange={(event) => setWeather(event.target.value)}
          ></input>
        </label>
      </div>
      <div>
        <label>
          visibility
          <input
            value={visibility}
            onChange={(event) => setVisibility(event.target.value)}
          ></input>
        </label>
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
