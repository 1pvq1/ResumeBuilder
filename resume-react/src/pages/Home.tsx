import { useState } from "react";
import { Link } from "react-router-dom";
import { useHubViewModel } from "../viewmodel/useHubViewModel";
import { useAppTheme } from "../viewmodel/ThemeContext";
import BaseLayout from "../presentation/layouts/BaseLayout";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Button as MuiButton, 
  Stack, 
  Avatar, 
  Chip
} from "@mui/material";
import ArticleIcon from "@mui/icons-material/Article";
import FolderSpecialIcon from "@mui/icons-material/FolderSpecial";
import ToggleOnIcon from "@mui/icons-material/ToggleOn";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";

export default function Home() {
  const { getResumeById, getBlogPosts, getPortfolioItems } = useHubViewModel();
  const { theme } = useAppTheme();
  
  const [displayMode, setDisplayMode] = useState<"dashboard" | "classic">(
    () => (localStorage.getItem("home-display-mode") as "dashboard" | "classic") || "dashboard"
  );

  const toggleDisplayMode = () => {
    const next = displayMode === "dashboard" ? "classic" : "dashboard";
    setDisplayMode(next);
    localStorage.setItem("home-display-mode", next);
  };

  const generalData = getResumeById("general");
  const posts = getBlogPosts().slice(0, 2);
  const projects = getPortfolioItems().slice(0, 2);

  const isMaterial = theme === "material";

  return (
    <BaseLayout>
      {/* Dynamic Scoped Home Portal */}
      {isMaterial ? (
        // Material UI Version
        <Box sx={{ mt: 2 }}>
          {/* Header & Mode Switcher */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Personal Hub
            </Typography>
            <MuiButton
              variant="outlined"
              size="small"
              onClick={toggleDisplayMode}
              startIcon={displayMode === "dashboard" ? <ToggleOnIcon color="primary" /> : <ToggleOffIcon />}
              sx={{ textTransform: "none" }}
            >
              Toggle View: {displayMode === "dashboard" ? "Modern Dashboard" : "Classic List"}
            </MuiButton>
          </Box>

          {displayMode === "dashboard" ? (
            // Modern Dashboard Layout
            <Grid container spacing={4}>
              {/* Bio & Intro Card */}
              <Grid size={{ xs: 12 }}>
                <Card sx={{ p: 2, borderRadius: 3, background: "linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(21, 101, 192, 0.08) 100%)" }}>
                  <CardContent>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems="center">
                      <Avatar
                        src={generalData.about.avatar}
                        sx={{ width: 90, height: 90, border: "2.5px solid #1976d2" }}
                      />
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                          {generalData.about.name}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 0.5, mb: 1.5 }}>
                          {generalData.about.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {generalData.about.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              {/* Resume Version Cards */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Resume Editions
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ textAlign: "center", p: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <CardContent>
                        <Box sx={{ color: "primary.main", fontSize: 40, mb: 1 }}>🛡️</Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>Security Edition</Typography>
                        <Typography variant="caption" color="text.secondary">Security Resume</Typography>
                      </CardContent>
                      <MuiButton component={Link} to="/resume/sec" variant="contained" size="small" fullWidth sx={{ mt: 2 }}>
                        View Resume
                      </MuiButton>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ textAlign: "center", p: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <CardContent>
                        <Box sx={{ color: "success.main", fontSize: 40, mb: 1 }}>💻</Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>Developer Edition</Typography>
                        <Typography variant="caption" color="text.secondary">Developer Resume</Typography>
                      </CardContent>
                      <MuiButton component={Link} to="/resume/dev" variant="contained" size="small" color="success" fullWidth sx={{ mt: 2 }}>
                        View Resume
                      </MuiButton>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ textAlign: "center", p: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <CardContent>
                        <Box sx={{ color: "warning.main", fontSize: 40, mb: 1 }}>📄</Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>General Edition</Typography>
                        <Typography variant="caption" color="text.secondary">General CV</Typography>
                      </CardContent>
                      <MuiButton component={Link} to="/resume/general" variant="contained" size="small" color="warning" fullWidth sx={{ mt: 2 }}>
                        View Resume
                      </MuiButton>
                    </Card>
                  </Grid>
                </Grid>
              </Grid>

              {/* Latest Blogs Preview */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Latest Blog Posts
                </Typography>
                <Stack spacing={2}>
                  {posts.map((post) => (
                    <Card key={post.id}>
                      <CardContent>
                        <Typography variant="caption" color="text.secondary">{post.date}</Typography>
                        <Typography 
                          variant="subtitle1" 
                          component={Link} 
                          to={`/blog/${post.id}`}
                          sx={{ fontWeight: 700, display: "block", mt: 0.5, textDecoration: "none", color: "inherit", "&:hover": { color: "primary.main" } }}
                        >
                          {post.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {post.summary}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                  <MuiButton component={Link} to="/blog" variant="text" size="small" endIcon={<ArticleIcon />}>
                    View All Posts
                  </MuiButton>
                </Stack>
              </Grid>

              {/* Featured Projects Preview */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Featured Projects
                </Typography>
                <Stack spacing={2}>
                  {projects.map((project) => (
                    <Card key={project.id}>
                      <CardContent>
                        <Typography variant="caption" color="text.secondary">{project.time}</Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 0.5 }}>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 1.5 }}>
                          {project.summary}
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                          {project.techStack.slice(0, 3).map((t) => (
                            <Chip key={t} label={t} size="small" variant="outlined" />
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                  <MuiButton component={Link} to="/portfolio" variant="text" size="small" endIcon={<FolderSpecialIcon />}>
                    View All Projects
                  </MuiButton>
                </Stack>
              </Grid>
            </Grid>
          ) : (
            // Classic List Layout (Material)
            <Stack spacing={3}>
              <Card sx={{ p: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Resume Editions</Typography>
                  <Stack spacing={2}>
                    <MuiButton component={Link} to="/resume/sec" variant="outlined" fullWidth sx={{ justifyContent: "flex-start", py: 1.5 }}>
                      🛡️ Security Resume
                    </MuiButton>
                    <MuiButton component={Link} to="/resume/dev" variant="outlined" fullWidth sx={{ justifyContent: "flex-start", py: 1.5 }}>
                      💻 Developer Resume
                    </MuiButton>
                    <MuiButton component={Link} to="/resume/general" variant="outlined" fullWidth sx={{ justifyContent: "flex-start", py: 1.5 }}>
                      📄 General CV
                    </MuiButton>
                  </Stack>
                </CardContent>
              </Card>

              <Card sx={{ p: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>More Sections</Typography>
                  <Stack direction="row" spacing={2}>
                    <MuiButton component={Link} to="/blog" variant="contained" color="primary">Blog Posts</MuiButton>
                    <MuiButton component={Link} to="/portfolio" variant="contained" color="secondary">Portfolio</MuiButton>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          )}
        </Box>
      ) : (
        // CSS-Based Layout (Minimal, Cyberpunk, Fluent)
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "10px" }}>
            <h1 style={{ margin: 0 }}>Lin An's Personal Hub</h1>
            <button 
              className="btn" 
              onClick={toggleDisplayMode} 
              style={{ border: "1px solid var(--border)", background: "transparent", cursor: "pointer", padding: "8px 16px", borderRadius: "6px" }}
            >
              View: {displayMode === "dashboard" ? "[ Dashboard ]" : "[ Classic List ]"}
            </button>
          </div>

          {displayMode === "dashboard" ? (
            // Modern Dashboard Layout
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {/* Bio block */}
              <section className="hero">
                <img className="avatar" src={generalData.about.avatar} alt="Avatar" />
                <div>
                  <h2 style={{ marginTop: 0 }}>{generalData.about.name}</h2>
                  <p className="meta">{generalData.about.title}</p>
                  <p style={{ lineHeight: 1.6 }}>{generalData.about.description}</p>
                </div>
              </section>

              {/* Resumes */}
              <div>
                <h3 style={{ borderBottom: "2px solid var(--border)", paddingBottom: "6px", color: "var(--neon1, var(--primary))" }}>
                  <i className="fa-solid fa-file-invoice" style={{ marginRight: "6px" }}></i> Resume Editions
                </h3>
                <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", marginTop: "12px" }}>
                  <section className="card" style={{ margin: 0, textAlign: "center", borderStyle: "solid" }}>
                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>🛡️</div>
                    <h4 style={{ margin: "4px 0" }}>Security Edition</h4>
                    <p className="meta" style={{ fontSize: "12px" }}>Security Analyst</p>
                    <Link to="/resume/sec" className="btn" style={{ display: "block", marginTop: "16px", border: "1px solid var(--border)" }}>View Resume</Link>
                  </section>
                  <section className="card" style={{ margin: 0, textAlign: "center", borderStyle: "solid" }}>
                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>💻</div>
                    <h4 style={{ margin: "4px 0" }}>Developer Edition</h4>
                    <p className="meta" style={{ fontSize: "12px" }}>Developer Engineer</p>
                    <Link to="/resume/dev" className="btn" style={{ display: "block", marginTop: "16px", border: "1px solid var(--border)" }}>View Resume</Link>
                  </section>
                  <section className="card" style={{ margin: 0, textAlign: "center", borderStyle: "solid" }}>
                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>📄</div>
                    <h4 style={{ margin: "4px 0" }}>General Edition</h4>
                    <p className="meta" style={{ fontSize: "12px" }}>General Template</p>
                    <Link to="/resume/general" className="btn" style={{ display: "block", marginTop: "16px", border: "1px solid var(--border)" }}>View Resume</Link>
                  </section>
                </div>
              </div>

              {/* Two columns: Blogs & Portfolios */}
              <div className="grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                <div>
                  <h3 style={{ borderBottom: "2px solid var(--border)", paddingBottom: "6px", color: "var(--neon1, var(--primary))" }}>
                    <i className="fa-solid fa-pen-nib" style={{ marginRight: "6px" }}></i> Latest Blog Posts
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
                    {posts.map((post) => (
                      <section key={post.id} className="card" style={{ margin: 0, padding: "16px", borderStyle: "solid" }}>
                        <span className="meta" style={{ fontSize: "12px" }}>{post.date}</span>
                        <h4 style={{ margin: "4px 0 8px 0" }}>
                          <Link to={`/blog/${post.id}`} style={{ borderBottom: "none" }}>{post.title}</Link>
                        </h4>
                        <p style={{ margin: 0, fontSize: "13px" }}>{post.summary}</p>
                      </section>
                    ))}
                    <Link to="/blog" style={{ fontSize: "13px", fontWeight: "bold" }}>View All Posts →</Link>
                  </div>
                </div>

                <div>
                  <h3 style={{ borderBottom: "2px solid var(--border)", paddingBottom: "6px", color: "var(--neon1, var(--primary))" }}>
                    <i className="fa-solid fa-rocket" style={{ marginRight: "6px" }}></i> Featured Projects
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
                    {projects.map((project) => (
                      <section key={project.id} className="card" style={{ margin: 0, padding: "16px", borderStyle: "solid" }}>
                        <span className="meta" style={{ fontSize: "12px" }}>{project.time}</span>
                        <h4 style={{ margin: "4px 0 4px 0" }}>{project.title}</h4>
                        <p style={{ margin: "0 0 10px 0", fontSize: "13px" }}>{project.summary}</p>
                        <div>
                          {project.techStack.slice(0, 2).map((t) => (
                            <span key={t} className="pill" style={{ fontSize: "11px", padding: "2px 6px" }}>{t}</span>
                          ))}
                        </div>
                      </section>
                    ))}
                    <Link to="/portfolio" style={{ fontSize: "13px", fontWeight: "bold" }}>View All Projects →</Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Classic List Layout (CSS)
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <section className="card" style={{ borderStyle: "solid" }}>
                <h3 style={{ marginTop: 0 }}>Choose a Resume Edition</h3>
                <ul style={{ paddingLeft: "20px", lineHeight: "2" }}>
                  <li>
                    <Link to="/resume/sec" style={{ fontWeight: 600 }}>🛡️ Security Resume</Link>
                  </li>
                  <li>
                    <Link to="/resume/dev" style={{ fontWeight: 600 }}>💻 Developer Resume</Link>
                  </li>
                  <li>
                    <Link to="/resume/general" style={{ fontWeight: 600 }}>📄 General CV</Link>
                  </li>
                </ul>
              </section>

              <section className="card" style={{ borderStyle: "solid" }}>
                <h3 style={{ marginTop: 0 }}>More Sections</h3>
                <div style={{ display: "flex", gap: "16px" }}>
                  <Link to="/blog" className="btn" style={{ border: "1px solid var(--border)", padding: "8px 16px" }}>Browse Blog</Link>
                  <Link to="/portfolio" className="btn" style={{ border: "1px solid var(--border)", padding: "8px 16px" }}>Browse Portfolio</Link>
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </BaseLayout>
  );
}
