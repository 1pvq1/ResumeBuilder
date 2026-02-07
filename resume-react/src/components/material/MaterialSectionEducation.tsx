import { Box, Typography } from "@mui/material";
import { resumeData } from "../../data/resume";
import MaterialEducationCard from "./MaterialEducationCard";

export default function MaterialSectionEducation() {
  return (
    <Box component="section" id="education" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        教育经历 Education
      </Typography>

      {resumeData.education.map((edu) => (
        <MaterialEducationCard key={edu.school} {...edu} />
      ))}
    </Box>
  );
}
