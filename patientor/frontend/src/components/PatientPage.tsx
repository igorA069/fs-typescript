import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import patientService from "../services/patientsService.ts";
import type { Diagnosis, Patient } from "../types.ts";

import { Female, Male, Transgender } from "@mui/icons-material";
import { Typography } from "@mui/material";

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
    let genderIcon = <Transgender />;
    if (patient.gender === "male") {
      genderIcon = <Male />;
    } else if (patient.gender === "female") {
      genderIcon = <Female />;
    } else {
      // use default value
    }

    const diagnosisCodeToName = (code: string): string => {
      const lookupResult = diagnoses.find(
        (diagnosis) => diagnosis.code === code,
      );
      if (lookupResult != null) {
        return lookupResult.name;
      }
      return "Unknown code";
    };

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
          {patient.entries.map((entry) => (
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
          ))}
        </Typography>
      </div>
    );
  }
};

export default PatientPage;
