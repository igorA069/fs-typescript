import type { Diagnosis, Entry } from "../../types";

const Entry = ({
  entry,
  diagnoses,
}: {
  entry: Entry;
  diagnoses: Diagnosis[];
}) => {
  const diagnosisCodeToName = (code: string): string => {
    const lookupResult = diagnoses.find((diagnosis) => diagnosis.code === code);
    if (lookupResult != null) {
      return lookupResult.name;
    }
    return "Unknown code";
  };

  return (
    <div key={entry.id}>
      {entry.date}: {entry.description}
      <br />
      <ul>
        {entry.diagnosisCodes?.map((code) => (
          <li key={code}>
            {code} {diagnosisCodeToName(code)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Entry;
