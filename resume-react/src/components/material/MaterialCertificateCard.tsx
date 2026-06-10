import { Card, CardContent, Typography } from "@mui/material";

interface CertificateProps {
  name: string;
  org?: string;
  time?: string;
  img?: string;
}

export default function MaterialCertificateCard({ name, org, time, img }: CertificateProps) {
  return (
    <Card elevation={2} sx={{ borderRadius: 2 }}>
      <img src={img} alt={name} className="cert-img" />

      <CardContent>
        <Typography variant="h3" color="primary">
          {name}
        </Typography>
        <Typography variant="body1">{org}</Typography>
        <Typography variant="body2" color="text.secondary">
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}
