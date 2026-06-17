import { Box, Typography, Grid } from "@mui/material";
import type { ICertificate } from "../../domain/resume.types";
import MaterialCertificateCard from "./MaterialCertificateCard";

export default function MaterialSectionCertificates({ certificates }: { certificates: ICertificate[] }) {
  return (
    <Box component="section" id="certs" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        证书
      </Typography>

      <Grid container spacing={2}>
        {certificates.map((cert) => (
          <Box key={cert.name} sx={{ width: '100%', p: 1 }}>
            <MaterialCertificateCard
              name={cert.name}
              org={cert.org ?? ""}
              time={cert.time ?? ""}
              img={cert.img}
            />
          </Box>
        ))}
      </Grid>
    </Box>
  );
}
