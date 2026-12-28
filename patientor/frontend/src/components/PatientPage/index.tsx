import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import patientService from "../../services/patientsService.ts";
import type { Diagnosis, Entry, Patient } from "../../types.ts";

import { Female, Male, Transgender } from "@mui/icons-material";
import { Typography, Stack } from "@mui/material";

import EntryDisplay from "./Entry.tsx";
import CreateEntry from "./CreateEntry.tsx";

const PatientPage = ({ diagnoses }: { diagnoses: Diagnosis[] }) => {
  const [patient, setPatient] = useState<Patient | null>(null);

  const params = useParams();

  useEffect(() => {
    if (params.id != null) {
      patientService.getById(params.id).then((result) => setPatient(result));
    }
  }, []);

  if (!patient) {
    return "Patient not found";
  } else {
    const handleAddEntry = (entry: Entry): void => {
      setPatient({ ...patient, entries: patient.entries.concat(entry) });
    };

    let genderIcon = <Transgender />;
    if (patient.gender === "male") {
      genderIcon = <Male />;
    } else if (patient.gender === "female") {
      genderIcon = <Female />;
    } else {
      // use default value
    }

    return (
      <div>
        <Typography variant="h5" component="div" gutterBottom={true}>
          {patient.name} {genderIcon}
        </Typography>

        <Typography variant="body2" component="div" gutterBottom={true}>
          ssn: {patient.ssn} <br />
          occupation: {patient.occupation} <br />
          date of birth: {patient.dateOfBirth} <br />
        </Typography>

        <Typography variant="h6" component="div" gutterBottom={true}>
          entries
        </Typography>

        <Typography variant="body2" component="div" gutterBottom={true}>
          <Stack spacing={3}>
            {patient.entries.map((entry) => (
              <EntryDisplay
                entry={entry}
                diagnoses={diagnoses}
                key={entry.id}
              />
            ))}
          </Stack>
        </Typography>

        <CreateEntry patientId={patient.id} handleAdd={handleAddEntry} />
      </div>
    );
  }
};

export default PatientPage;
