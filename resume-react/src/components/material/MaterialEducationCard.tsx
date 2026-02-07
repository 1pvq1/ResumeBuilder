import { Card, CardContent, Typography } from "@mui/material";

interface EducationProps {
  school: string;
  degree: string;
  time: string;
}

export default function MaterialEducationCard({ school, degree, time }: EducationProps) {
  return (
    <Card elevation={2} sx={{ mb: 2, borderRadius: 2 }}>
      <CardContent>
        <Typography variant="h6" color="primary">
          {school}
        </Typography>
        <Typography variant="subtitle1">{degree}</Typography>
        <Typography variant="body2" color="text.secondary">
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}
