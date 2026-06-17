import { Box, Typography } from "@mui/material";
import type { IEducation } from "../../domain/resume.types";
import MaterialEducationCard from "./MaterialEducationCard";

export default function MaterialSectionEducation({ education }: { education: IEducation[] }) {
  return (
    <Box component="section" id="education" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        教育经历
      </Typography>

      {education.map((edu) => (
        <MaterialEducationCard key={edu.school} {...edu} />
      ))}
    </Box>
  );
}
