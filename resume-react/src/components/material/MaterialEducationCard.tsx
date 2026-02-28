import { Card, CardContent, Typography } from "@mui/material";

interface EducationProps {
  school: string;
  degree: string;
  time: string;
  details:string;
}

export default function MaterialEducationCard({ school, degree, time, details }: EducationProps) {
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
        <Typography variant="body2" color="text.secondary">
          {details}
        </Typography>
      </CardContent>
    </Card>
  );
}
