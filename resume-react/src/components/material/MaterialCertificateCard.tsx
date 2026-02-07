import { Card, CardContent, Typography } from "@mui/material";

interface CertificateProps {
  name: string;
  issuer: string;
  time: string;
}

export default function MaterialCertificateCard({ name, issuer, time }: CertificateProps) {
  return (
    <Card elevation={2} sx={{ borderRadius: 2 }}>
      <CardContent>
        <Typography variant="h6" color="primary">
          {name}
        </Typography>
        <Typography variant="body2">{issuer}</Typography>
        <Typography variant="body2" color="text.secondary">
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}
