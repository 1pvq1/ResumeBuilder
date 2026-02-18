import { Typography, Box, Grid } from "@mui/material";
import MaterialSkillCard from "./MaterialSkillCard";

interface SkillGroupProps {
  title: string;
  skills: {
    title: string;
    list: string[];
    description?: string[];
  }[];
}

export default function MaterialSkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>

      <Grid container spacing={2}>
        {skills.map((skill) => (
          <Grid item xs={12} sm={6} key={skill.title}>
            <MaterialSkillCard title={skill.title} items={skill.list} description={skill.description} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
