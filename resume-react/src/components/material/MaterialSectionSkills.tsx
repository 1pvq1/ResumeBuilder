import { Typography, Box, Grid } from "@mui/material";
// import { resumeData } from "../../data/resume";
import { resumeDev } from "../../data/resume_dev";
import MaterialSkillGroup from "./MaterialSkillGroup";


// sec ver data
// const orderedSkills = [...resumeData.skills].sort((a, b) => {
//   const order = ["开发能力", "渗透测试", "逆向分析", "其他"];
//   return order.indexOf(a.group) - order.indexOf(b.group);
// });

// dev ver data
// const orderedSkills = [...resumeData.skills].sort((a, b) => {
//   const order = ["开发能力", "渗透测试", "逆向分析", "其他"];
//   return order.indexOf(a.group) - order.indexOf(b.group);
// });
const orderedSkills = [...resumeDev.skills]


export default function MaterialSectionSkills() {
  return (
    <Box component="section" id="skills" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        技能
      </Typography>


        {/* {resumeData.skills.map((group) => ( */}
        {orderedSkills.map((group) => (
          <Grid key={group.group} size={{ xs: 12, md: 6 }}>
            <MaterialSkillGroup
              // key={group.group}
              title={group.group}
              skills={group.items}
            />
          </Grid>
        ))}
    </Box>
  );
}
