import { Box, Typography } from "@mui/material";
import type { IExperience } from "../../domain/resume.types";
import MaterialExperienceCard from "./MaterialExperienceCard";

export default function MaterialSectionExperience({ experience }: { experience: IExperience[] }) {
  return (
    <Box component="section" id="experience" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        工作 / 实习经历
      </Typography>

      {experience.map((exp) => (
        <MaterialExperienceCard key={exp.company} {...exp} />
      ))}
    </Box>
  );
}
