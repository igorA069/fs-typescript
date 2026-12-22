import { useState } from "react";

import { Paper, Typography, Stack, TextField, Button } from "@mui/material";

const CreateEntry = () => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [rating, setRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  const onAdd = (event: React.SubmitEvent) => {
    event.preventDefault();
    // TODO
  };

  return (
    <form onSubmit={onAdd}>
      <Paper sx={{ p: 2, mt: 2 }} elevation={12}>
        <Typography variant="h5" component="p">
          New HealthCheck Entry
        </Typography>
        <Stack>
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
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            required
            label="Health Check Rating (0-3)"
            sx={{ m: 1 }}
            size="small"
          />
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
