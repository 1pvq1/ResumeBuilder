import { useHubViewModel } from "../../viewmodel/useHubViewModel";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import BaseLayout from "../../presentation/layouts/BaseLayout";
import { Link } from "react-router-dom";
import { Box, Typography, Card, CardContent, Grid, Chip, Stack } from "@mui/material";

export default function BlogList() {
  const { getBlogPosts } = useHubViewModel();
  const { theme } = useAppTheme();
  const posts = getBlogPosts();

  const isMaterial = theme === "material";

  return (
    <BaseLayout>
      {isMaterial ? (
        <Box sx={{ mt: 2 }}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 4 }}>
            文章博客
          </Typography>
          <Grid container spacing={3}>
            {posts.map((post) => (
              <Grid size={{ xs: 12 }} key={post.id}>
                <Card sx={{ display: "flex", flexDirection: "column", p: 1, borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {post.date} • {post.readingTime}
                    </Typography>
                    <Typography 
                      variant="h5" 
                      component={Link} 
                      to={`/blog/${post.id}`}
                      sx={{ 
                        fontWeight: 700, 
                        mt: 1, 
                        display: "block", 
                        textDecoration: "none", 
                        color: "text.primary",
                        "&:hover": { color: "primary.main" }
                      }}
                    >
                      {post.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, mb: 2 }}>
                      {post.summary}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      {post.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <div className="wrap">
          <h2 style={{ marginBottom: "24px" }}>
            <i className="fa-solid fa-book" style={{ marginRight: "8px" }}></i> 文章博客
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {posts.map((post) => (
              <section key={post.id} className="card" style={{ margin: 0, borderStyle: "solid" }}>
                <div className="meta" style={{ marginBottom: "8px" }}>
                  {post.date} • <span style={{ fontStyle: "italic" }}>{post.readingTime}</span>
                </div>
                <h3 style={{ margin: "4px 0 10px 0", fontSize: "20px" }}>
                  <Link to={`/blog/${post.id}`} style={{ borderBottom: "none", fontWeight: 700 }}>
                    {post.title}
                  </Link>
                </h3>
                <p style={{ margin: "0 0 12px 0", lineHeight: 1.6 }}>{post.summary}</p>
                <div>
                  {post.tags.map((tag) => (
                    <span key={tag} className="pill" style={{ marginRight: "6px" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </BaseLayout>
  );
}
