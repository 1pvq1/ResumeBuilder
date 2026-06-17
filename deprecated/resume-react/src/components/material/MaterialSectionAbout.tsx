import { Paper, Typography, Avatar, Stack, Box } from "@mui/material";
import type { IAbout } from "../../domain/resume.types";

export default function MaterialSectionAbout({ about }: { about: IAbout }) {

  return (
    <Paper
      id="about"
      elevation={3}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 2
      }}
    >
      {/* 顶部：头像 + 姓名 + Title */}
      <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
        <Avatar
          src={about.avatar}
          alt={about.name}
          sx={{
            width: 96,
            height: 96,
            border: "2px solid",
            borderColor: "primary.main",
            boxShadow: 2
          }}
        />

        <Box>
          <Typography variant="h1" sx={{ fontWeight: 700 }}>
            {about.name}
          </Typography>

          <Typography variant="h3" color="text.secondary">
            {about.title}
          </Typography>
        </Box>
      </Stack>

      {/* 下方：简介 */}
      <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600, mb: 1 }}>
        个人简介
      </Typography>

      <Typography variant="body2" sx={{ mb: 2 }}>
        {about.description}
      </Typography>

      {/* 联系方式 */}
      <Stack spacing={0.5}>
        <Typography><i className="fa-solid fa-envelope"></i> {about.email}</Typography>
        <Typography><i className="fa-brands fa-github"></i> {about.github}</Typography>
        <Typography><i className="fa-solid fa-phone"></i> {about.phone}</Typography>
      </Stack>
    </Paper>
  );
}
