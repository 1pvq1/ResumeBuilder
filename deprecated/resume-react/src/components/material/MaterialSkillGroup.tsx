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
    <Box sx={{ mb: 1 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>

      <Grid container spacing={1}>
        {skills.map((skill) => (
          <Grid key={skill.title} size={{ xs: 12, sm: 6 }} >
            <MaterialSkillCard key={skill.title}
              title={skill.title}
              items={skill.list}
              description={skill.description} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
