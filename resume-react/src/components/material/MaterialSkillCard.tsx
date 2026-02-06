import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

interface SkillCardProps {
  title: string;
  items: string[];
  description?: string[];
}

export default function MaterialSkillCard({ title, items, description }: SkillCardProps) {
  return (
    <Card elevation={2} sx={{ borderRadius: 2, mb: 2 }}>
      <CardContent>

        <Typography variant="h6" color="primary" gutterBottom>
          {title}
        </Typography>

        {/* 技能标签 */}
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1 }}>
          {items.map((item) => (
            <Chip key={item} label={item} color="primary" variant="outlined" />
          ))}
        </Stack>

        {/* 描述 */}
        {description && (
          <Stack component="ul" sx={{ pl: 2, mt: 1 }}>
            {description.map((line, idx) => (
              <Typography component="li" key={idx} variant="body2" color="text.secondary">
                {line}
              </Typography>
            ))}
          </Stack>
        )}

      </CardContent>
    </Card>
  );
}
