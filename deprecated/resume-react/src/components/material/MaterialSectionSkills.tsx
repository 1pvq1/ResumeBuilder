import { Typography, Box, Grid } from "@mui/material";
import type { ISkillGroup } from "../../domain/resume.types";
import MaterialSkillGroup from "./MaterialSkillGroup";

export default function MaterialSectionSkills({ skills }: { skills: ISkillGroup[] }) {
  return (
    <Box component="section" id="skills" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        技能
      </Typography>

      <Grid container spacing={2}>
        {skills.map((group) => (
          <Grid key={group.group} size={{ xs: 12, md: 6 }}>
            <MaterialSkillGroup
              title={group.group}
              skills={group.items}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
