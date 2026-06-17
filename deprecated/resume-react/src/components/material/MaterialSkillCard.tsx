import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

interface SkillCardProps {
  title: string;
  items: string[];
  description?: string[];
}

export default function MaterialSkillCard({ title, items, description }: SkillCardProps) {
  return (
    <Card elevation={2} 
    sx={{
      borderRadius: 2, mb: 2, border: "1px solid", borderColor: "divider",
      backgroundColor: "background.paper",        display: "flex",
        flexDirection: "column",
        height: "85%"   // ★ 关键：让卡片填满 Grid 单元格
    }} >
      <CardContent sx={{ p: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 600, mb: 1 }}>
          {title}
        </Typography>

        {/* skill tags */}
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1 }}>
          {items.map((item) => (
            <Chip 
            key={item} label={item} size="small" color="primary" variant="outlined" 
            sx={{ height: 22, fontSize: 12 }} />
          ))}
        </Stack>

        {description && (
          <Stack component="ul" sx={{ pl: 2 }}>
            {description.map((line, idx) => (
              <Typography 
              component="li" key={idx} variant="body2" color="text.secondary" sx={{ mb: 0.5 }} >
                {line}
              </Typography>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
