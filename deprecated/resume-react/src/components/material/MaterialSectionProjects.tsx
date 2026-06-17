import { Box, Typography } from "@mui/material";
import type { IProject } from "../../domain/resume.types";
import MaterialProjectCard from "./MaterialProjectCard";

export default function MaterialSectionProjects({ projects }: { projects: IProject[] }) {

  return (
    <Box component="section" id="projects" sx={{ mb: 4 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        项目经历
      </Typography>

      {projects.map((project, index) => (
          <MaterialProjectCard key={project.title} index={index + 1} {...project} />
      ))}
    </Box>
  );
}

// import {
//   Box,
//   Typography,
//   Chip,
//   Stack,
//   useTheme,
// } from "@mui/material";

// import {
//   Timeline,
//   TimelineItem,
//   TimelineSeparator,
//   TimelineConnector,
//   TimelineContent,
//   TimelineDot,
// } from "@mui/lab";

// import { resumeData } from "../../data/resume";

// export default function MaterialSectionProjects() {
//   const projects = resumeData.projects;
//   const theme = useTheme();

//   return (
//     <Box component="section" id="projects" sx={{ mb: 4 }}>
//       <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
//         项目经历
//       </Typography>

//       <Timeline position="alternate">
//         {projects.map((project, index) => (
//           <TimelineItem key={project.title}>
//             <TimelineSeparator>
//               <TimelineDot
//                 sx={{
//                   backgroundColor: theme.palette.primary.main,
//                   boxShadow: "0 0 0 4px rgba(88,166,255,0.15)",
//                 }}
//               />
//               {index !== projects.length - 1 && (
//                 <TimelineConnector
//                   sx={{
//                     backgroundColor: theme.palette.divider,
//                   }}
//                 />
//               )}
//             </TimelineSeparator>

//             <TimelineContent sx={{ pb: 4, maxWidth: "calc(100% - 100px)" }}>
//               {/* Time */}
//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//                 sx={{ fontWeight: 600, mb: 0.5 }}
//               >
//                 {project.time}
//               </Typography>

//               <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
//                 {project.title}
//               </Typography>

//               {/* tech stack */}
//               <Stack direction="row" spacing={1} sx={{ mb: 1 }} flexWrap="wrap">
//                 {project.tech.split(",").map((t) => (
//                   <Chip
//                     key={t}
//                     label={t.trim()}
//                     size="small"
//                     color="primary"
//                     variant="outlined"
//                   />
//                 ))}
//               </Stack>

//               {/* proj intro */}
//               <Typography variant="body1" sx={{ mb: 1 }}>
//                 {project.summary}
//               </Typography>

//               {/* contribute */}
//               <Stack component="ul" sx={{ pl: 2 }}>
//                 {project.contribution.map((c, idx) => (
//                   <Typography
//                     component="li"
//                     key={idx}
//                     variant="body2"
//                     color="text.secondary"
//                     sx={{ mb: 0.5 }}
//                   >
//                     {c}
//                   </Typography>
//                 ))}
//               </Stack>
//             </TimelineContent>
//           </TimelineItem>
//         ))}
//       </Timeline>
//     </Box>
//   );
// }
