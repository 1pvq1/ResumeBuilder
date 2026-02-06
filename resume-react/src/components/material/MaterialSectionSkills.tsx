import { Typography, Box } from "@mui/material";
import { resumeData } from "../../data/resume";
import MaterialSkillGroup from "./MaterialSkillGroup";

export default function MaterialSectionSkills() {
  return (
    <Box component="section" id="skills" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        技能 Skills
      </Typography>

      {resumeData.skills.map((group) => (
        <MaterialSkillGroup
          key={group.group}
          title={group.group}
          skills={group.items}
        />
      ))}
    </Box>
  );
}
