import { Typography, Stack } from "@mui/material";

interface ExperienceProps {
  company: string;
  role: string;
  time: string;
  details: string[];
}

export default function MaterialExperienceCard({
  company,
  role,
  time,
  details
}: ExperienceProps) {
  return (
    <Stack sx={{ mb: 2 }}>
      <Typography variant="h6" color="primary">
        {company}
      </Typography>

      <Typography variant="subtitle1">{role}</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {time}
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
