import { Box, Typography } from "@mui/material";
import { resumeData } from "../../data";
import MaterialExperienceCard from "./MaterialExperienceCard";

export default function MaterialSectionExperience() {
  return (
    <Box component="section" id="experience" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        工作 / 实习经历
      </Typography>

      {resumeData.experience.map((exp: any) => (
        <MaterialExperienceCard key={exp.company} {...exp} />
      ))}
    </Box>
  );
}
