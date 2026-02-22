import { Box, Typography, Grid } from "@mui/material";
import { resumeData } from "../../data/resume";
import MaterialCertificateCard from "./MaterialCertificateCard";

export default function MaterialSectionCertificates() {
  return (
    <Box component="section" id="certs" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        证书
      </Typography>

      <Grid container spacing={2}>
        {resumeData.certificates.map((cert) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={cert.name}>
            <MaterialCertificateCard issuer={""} {...cert} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
