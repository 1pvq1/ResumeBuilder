import { Paper, Typography } from "@mui/material";

export default function MaterialFooter({ description }: { description: string }) {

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
      <Typography variant="body2">{description}</Typography>
    </Paper>
  );
}
