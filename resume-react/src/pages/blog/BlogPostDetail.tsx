import { useParams, Link } from "react-router-dom";
import { useHubViewModel } from "../../viewmodel/useHubViewModel";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import BaseLayout from "../../presentation/layouts/BaseLayout";
import MarkdownRenderer from "../../presentation/components/common/MarkdownRenderer";
import { Box, Typography, Button as MuiButton, Chip, Stack, Paper } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function BlogPostDetail() {
  const { id } = useParams<{ id: string }>();
  const { getBlogPostById } = useHubViewModel();
  const { theme } = useAppTheme();

  const post = getBlogPostById(id);
  const isMaterial = theme === "material";

  if (!post) {
    return (
      <BaseLayout>
        <div className="wrap" style={{ textAlign: "center", padding: "64px 0" }}>
          <h2>文章未找到</h2>
          <p>抱歉，您请求的博客文章不存在。</p>
          <Link to="/blog">返回博客列表</Link>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      {isMaterial ? (
        <Box sx={{ mt: 2 }}>
          <MuiButton
            component={Link}
            to="/blog"
            startIcon={<ArrowBackIcon />}
            sx={{ mb: 3, textTransform: "none" }}
          >
            返回列表
          </MuiButton>

          <Paper elevation={0} sx={{ p: 4, borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {post.date} • {post.readingTime}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mt: 1, mb: 2 }}>
              {post.title}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
              {post.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Stack>

            <Box sx={{ mt: 2 }}>
              <MarkdownRenderer content={post.content} />
            </Box>
          </Paper>
        </Box>
      ) : (
        <div className="wrap">
          <div style={{ marginBottom: "20px" }}>
            <Link to="/blog" className="btn" style={{ textDecoration: "none", border: "1px solid var(--border)", padding: "8px 16px", display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "6px" }}>
              <i className="fa-solid fa-arrow-left"></i> 返回列表
            </Link>
          </div>

          <article className="card" style={{ padding: "24px", borderStyle: "solid" }}>
            <div className="meta" style={{ marginBottom: "8px" }}>
              {post.date} • <span style={{ fontStyle: "italic" }}>{post.readingTime}</span>
            </div>
            <h1 style={{ margin: "4px 0 16px 0", fontSize: "28px", lineHeight: 1.3 }}>{post.title}</h1>

            <div style={{ marginBottom: "24px" }}>
              {post.tags.map((tag) => (
                <span key={tag} className="pill" style={{ marginRight: "6px" }}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-divider" style={{ margin: "24px 0" }}></div>

            <MarkdownRenderer content={post.content} />
          </article>
        </div>
      )}
    </BaseLayout>
  );
}
