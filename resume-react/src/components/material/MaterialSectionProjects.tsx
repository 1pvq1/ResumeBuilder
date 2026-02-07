import { Box, Typography } from "@mui/material";
import { resumeData } from "../../data/resume";
import MaterialProjectCard from "./MaterialProjectCard";

export default function MaterialSectionProjects() {
  const projects = resumeData.projects;

  return (
    <Box component="section" id="projects" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        项目经历 Projects
      </Typography>

      {projects.map((project, index) => (
        <MaterialProjectCard key={project.title} index={index + 1} {...project} />
      ))}
    </Box>
  );
}
