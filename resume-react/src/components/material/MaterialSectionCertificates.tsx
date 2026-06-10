import { Box, Typography, Grid } from "@mui/material";
// import { resumeData } from "../../data/resume";
import { resumeData } from "../../data";
import MaterialCertificateCard from "./MaterialCertificateCard";

export default function MaterialSectionCertificates() {
  return (
    <Box component="section" id="certs" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        证书
      </Typography>

      <Grid container spacing={2}>
        {resumeData.certificates.map((cert) => (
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
