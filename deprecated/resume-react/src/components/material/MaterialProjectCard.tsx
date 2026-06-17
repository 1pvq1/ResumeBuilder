import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";
import type { IProject } from "../../domain/resume.types";

interface ProjectProps extends IProject {
  index?: number;
}

export default function MaterialProjectCard({
  title,
  time,
  tech,
  summary,
  contribution,
  index
}: ProjectProps) {
  return (
    <Card elevation={3} sx={{ mb: 1, borderRadius: 2 }}>
      <CardContent>

        <Typography variant="h3" color="primary" gutterBottom>
          {index ? `${index}. ${title}` : title}
        </Typography>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          {time}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          {tech.split(/\s*\+\s*|\s*,\s*/).map((t) => (
            <Chip key={t} label={t.trim()} size="small" color="primary" variant="outlined" />
          ))}
        </Stack>

        <Typography variant="body1" sx={{ mb: 1 }}>
          {summary}
        </Typography>

        <Stack component="ul" sx={{ pl: 2 }}>
          {contribution.map((c, idx) => (
            <Typography component="li" key={idx} variant="body2">
              {c}
            </Typography>
          ))}
        </Stack>

      </CardContent>
    </Card>
  );
}
