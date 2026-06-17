import { Typography, Stack } from "@mui/material";
import type { IExperience } from "../../domain/resume.types";

type ExperienceProps = IExperience;

export default function MaterialExperienceCard({
  company,
  role,
  time,
  summary,
  details
}: ExperienceProps) {
  return (
    <Stack sx={{ mb: 2 }}>
      <Typography variant="h3" color="primary">
        {company}
      </Typography>

      <Typography variant="subtitle1">{role}</Typography>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
        {time}
      </Typography>

      <Typography variant="body1" sx={{ mb: 1.5 }}>
        {summary}
      </Typography>

      <Stack component="ul" sx={{ pl: 2 }}>
        {details.map((d, idx) => (
          <Typography component="li" key={idx} variant="body2">
            {d}
          </Typography>
        ))}
      </Stack>
    </Stack>
  );
}
