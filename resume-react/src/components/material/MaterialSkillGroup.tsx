import { Typography, Box } from "@mui/material";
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

      {skills.map((skill) => (
        <MaterialSkillCard
          key={skill.title}
          title={skill.title}
          items={skill.list}
          description={skill.description}
        />
      ))}
    </Box>
  );
}
