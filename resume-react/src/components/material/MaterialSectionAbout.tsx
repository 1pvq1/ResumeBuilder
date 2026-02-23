import { Paper, Typography, Avatar, Stack, Box } from "@mui/material";
import { resumeData } from "../../data/resume";

export default function MaterialSectionAbout() {
  const about = resumeData.about;

  return (
    <Paper
      id="about"
      elevation={3}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 2,
        display: "flex",
        gap: 3,
        alignItems: "center"
      }}
    >
      {/* 头像 */}
      <Avatar
        src="/assets/icons/avatar.png"
        alt="头像"
        sx={{ width: 96, height: 96 }}
      />

      {/* 文本内容 */}
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {about.name}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          {about.title}
        </Typography>

        <Typography variant="h6" color="primary" sx={{ mb: 1 }}>
          个人简介
        </Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          {about.description}
        </Typography>

        <Stack spacing={0.5}>
            <Typography><i className="fa-solid fa-envelope"></i> {about.email}</Typography>
            <Typography><i className="fa-brands fa-github"></i> {about.github}</Typography>
            <Typography><i className="fa-solid fa-phone"></i> {about.phone}</Typography>
        </Stack>
      </Box>
    </Paper>
  );
}
