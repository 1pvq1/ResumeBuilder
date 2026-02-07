import { Paper, Typography } from "@mui/material";
import { resumeData } from "../../data/resume";

export default function MaterialFooter() {
  const footer = resumeData.footer;

  return (
    <Paper
      elevation={3}
      sx={{
        mt: 4,
        p: 2,
        textAlign: "center",
        borderRadius: 2,
        backgroundColor: "primary.dark",
        color: "white"
      }}
    >
      <Typography variant="body2">{footer.description}</Typography>
    </Paper>
  );
}
