import type { Diagnosis, Entry, HealthCheckRating } from "../../types";

import { assertNever } from "../../utils";

import { Paper, Typography } from "@mui/material";

import {
  LocalHospital,
  MonitorHeart,
  Work,
  Favorite,
  QuestionMark,
} from "@mui/icons-material";

const entryTypeToIcon = (entry: Entry): React.JSX.Element => {
  switch (entry.type) {
    case "HealthCheck":
      return <MonitorHeart />;
    case "Hospital":
      return <LocalHospital />;
    case "OccupationalHealthcare":
      return <Work />;
    default:
      assertNever(entry);
      return <QuestionMark />;
  }
};

const healthCheckRatingToIcon = (
  healthCheckRating: HealthCheckRating,
): React.JSX.Element => {
  switch (healthCheckRating) {
    case 0:
      return <Favorite sx={{ color: "green" }} />;
    case 1:
      return <Favorite sx={{ color: "yellow" }} />;
    case 2:
      return <Favorite sx={{ color: "orange" }} />;
    case 3:
      return <Favorite sx={{ color: "red" }} />;
    default:
      assertNever(healthCheckRating);
      return <QuestionMark />;
  }
};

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
    <Paper sx={{ p: 1 }}>
      <Typography variant="body2">
        {entry.date} {entryTypeToIcon(entry)}
        <br />
        {entry.description}
      </Typography>

      {entry.type === "HealthCheck" &&
        healthCheckRatingToIcon(entry.healthCheckRating)}

      <ul>
        {entry.diagnosisCodes?.map((code) => (
          <Typography variant="body2" component="li" key={code}>
            {code} {diagnosisCodeToName(code)}
          </Typography>
        ))}
      </ul>

      <Typography variant="body2">Diagnose by {entry.specialist}</Typography>
    </Paper>
  );
};

export default Entry;
