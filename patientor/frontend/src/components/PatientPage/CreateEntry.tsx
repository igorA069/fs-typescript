import { useState } from "react";

import patientsService from "../../services/patientsService";

import { Entry, HealthCheckRating } from "../../types";

import {
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";

const CreateEntry = ({
  patientId,
  handleAdd,
}: {
  patientId: string;
  handleAdd: (entry: Entry) => void;
}) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    Object.values(HealthCheckRating)[0],
  );
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  const [isError, setIsError] = useState(false);
  const [notificationText, setNotificationText] = useState("");

  const showNotification = (text: string, isSuccess: boolean): void => {
    setIsError(!isSuccess);
    setNotificationText(text);
    setTimeout(() => {
      setNotificationText("");
    }, 3000);
  };

  const onAdd = async (event: React.SubmitEvent) => {
    event.preventDefault();

    try {
      const entry = await patientsService.addEntry(patientId, {
        date,
        description,
        specialist,
        diagnosisCodes: diagnosisCodes.split(/\s*,\s*/),
        healthCheckRating,
        type: "HealthCheck",
      });
      setDate("");
      setDescription("");
      setSpecialist("");
      setHealthCheckRating(Object.values(HealthCheckRating)[0]);
      setDiagnosisCodes("");

      showNotification("Entry successfully added", true);

      handleAdd(entry);
    } catch (e) {
      showNotification(String(e), false); // TODO: improve error handling
    }
  };

  return (
    <form onSubmit={onAdd}>
      <Paper sx={{ p: 2, mt: 2 }} elevation={12}>
        <Typography variant="h5" component="p">
          New HealthCheck Entry
        </Typography>
        <Stack>
          {notificationText !== "" && (
            <Alert severity={isError ? "error" : "success"}>
              {notificationText}
            </Alert>
          )}
          <TextField
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            label="Date"
            sx={{ m: 1 }}
            size="small"
          />
          <TextField
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            label="Description"
            sx={{ m: 1 }}
            size="small"
          />
          <TextField
            value={specialist}
            onChange={(event) => setSpecialist(event.target.value)}
            required
            label="Specialist"
            sx={{ m: 1 }}
            size="small"
          />
          <TextField
            value={healthCheckRating}
            onChange={(event) =>
              setHealthCheckRating(
                parseInt(event.target.value) as HealthCheckRating,
              )
            }
            required
            select
            label="Health Check Rating"
            sx={{ m: 1 }}
            size="small"
          >
            {Object.values(HealthCheckRating).map((element) => (
              <MenuItem key={element} value={element}>
                {element}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            value={diagnosisCodes}
            onChange={(event) => setDiagnosisCodes(event.target.value)}
            required
            label="Diagnosis Codes (comma-separated)"
            sx={{ m: 1 }}
            size="small"
          />
          <Button variant="contained" type="submit">
            add
          </Button>
        </Stack>
      </Paper>
    </form>
  );
};

export default CreateEntry;
