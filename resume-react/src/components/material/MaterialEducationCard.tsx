import { Card, CardContent, Typography } from "@mui/material";
import type { IEducation } from "../../domain/resume.types";

type EducationProps = IEducation;

export default function MaterialEducationCard({
  school,
  major,
  degree,
  time,
  details,
}: EducationProps) {
  return (
    <Card elevation={2} sx={{ mb: 2, borderRadius: 2 }}>
      <CardContent>
        <Typography variant="h3" color="primary">
          {school}
        </Typography>
        <Typography variant="subtitle1">{major} | {degree}</Typography>
        <Typography variant="body1" color="text.secondary">
          {time}
        </Typography>
        {details.map((detail) => (
          <Typography key={detail} variant="body2" color="text.secondary">
            {detail}
          </Typography>
        ))}
      </CardContent>
    </Card>
  );
}
