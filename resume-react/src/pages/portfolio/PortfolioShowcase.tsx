import { useHubViewModel } from "../../viewmodel/useHubViewModel";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import BaseLayout from "../../presentation/layouts/BaseLayout";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Chip, 
  Button as MuiButton, 
  Divider, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText 
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SettingsIcon from "@mui/icons-material/Settings";

export default function PortfolioShowcase() {
  const { getPortfolioItems } = useHubViewModel();
  const { theme } = useAppTheme();
  const projects = getPortfolioItems();

  const isMaterial = theme === "material";

  return (
    <BaseLayout>
      {isMaterial ? (
        <Box sx={{ mt: 2 }}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 4 }}>
            项目作品履历
          </Typography>
          <Grid container spacing={4}>
            {projects.map((project) => (
              <Grid size={{ xs: 12 }} key={project.id}>
                <Card sx={{ p: 2, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
                  <CardContent>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 1 }}>
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                          {project.title}
                        </Typography>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {project.subtitle}
                        </Typography>
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        {project.time}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, my: 2 }}>
                      {project.techStack.map((tech) => (
                        <Chip key={tech} label={tech} size="small" color="primary" variant="outlined" />
                      ))}
                    </Box>

                    <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
                      {project.summary}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
                      <SettingsIcon fontSize="small" color="primary" /> 主要贡献与功能实现
                    </Typography>
                    <List dense>
                      {project.details.map((detail, idx) => (
                        <ListItem key={idx} disableGutters>
                          <ListItemIcon sx={{ minWidth: 28 }}>
                            <CheckCircleOutlineIcon fontSize="small" color="success" />
                          </ListItemIcon>
                          <ListItemText primary={detail} />
                        </ListItem>
                      ))}
                    </List>

                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 2, mb: 1, color: "warning.dark" }}>
                      💡 核心技术攻关与突破
                    </Typography>
                    <List dense>
                      {project.challengesSolved.map((challenge, idx) => (
                        <ListItem key={idx} disableGutters>
                          <ListItemText 
                            primary={challenge} 
                            primaryTypographyProps={{ fontSize: 13.5, color: "text.secondary", sx: { pl: 1, borderLeft: "2px solid", borderColor: "warning.light" } }} 
                          />
                        </ListItem>
                      ))}
                    </List>

                    {project.githubUrl && (
                      <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
                        <MuiButton
                          href={project.githubUrl}
                          target="_blank"
                          variant="outlined"
                          size="small"
                          startIcon={<GitHubIcon />}
                          sx={{ textTransform: "none" }}
                        >
                          查看源码 (GitHub)
                        </MuiButton>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <div className="wrap">
          <h2 style={{ marginBottom: "24px" }}>
            <i className="fa-solid fa-folder-open" style={{ marginRight: "8px" }}></i> 项目作品履历
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {projects.map((project) => (
              <section key={project.id} className="card" style={{ margin: 0, padding: "24px", borderStyle: "solid" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", alignItems: "baseline", gap: "10px" }}>
                  <h3 style={{ margin: 0, fontSize: "22px", fontWeight: 800 }}>{project.title}</h3>
                  <span className="meta">{project.time}</span>
                </div>
                <div className="meta" style={{ marginTop: "4px", fontSize: "14px", fontStyle: "italic" }}>
                  {project.subtitle}
                </div>

                <div className="tech-path" style={{ margin: "16px 0" }}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className="pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <p style={{ fontWeight: 600, margin: "12px 0", fontSize: "15px" }}>{project.summary}</p>

                <div className="cyber-divider" style={{ margin: "16px 0" }}></div>

                <h4 style={{ margin: "12px 0 8px 0", color: "var(--neon1, var(--primary))" }}>
                  <i className="fa-solid fa-circle-check" style={{ marginRight: "6px" }}></i> 主要贡献与功能实现
                </h4>
                <ul className="project-contrib" style={{ paddingLeft: "20px" }}>
                  {project.details.map((detail, idx) => (
                    <li key={idx} style={{ marginBottom: "6px" }}>{detail}</li>
                  ))}
                </ul>

                <h4 style={{ margin: "18px 0 8px 0", color: "var(--neon2, var(--accent3))" }}>
                  <i className="fa-solid fa-lightbulb" style={{ marginRight: "6px" }}></i> 核心技术攻关与突破
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingLeft: "4px" }}>
                  {project.challengesSolved.map((challenge, idx) => (
                    <p key={idx} style={{ margin: 0, fontSize: "13.5px", paddingLeft: "10px", borderLeft: "2px solid var(--border)", color: "var(--muted)" }}>
                      {challenge}
                    </p>
                  ))}
                </div>

                {project.githubUrl && (
                  <div style={{ marginTop: "24px", textAlign: "right" }}>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn" 
                      style={{ textDecoration: "none", border: "1px solid var(--border)", padding: "6px 12px", borderRadius: "6px", fontSize: "13px" }}
                    >
                      <i className="fa-brands fa-github" style={{ marginRight: "6px" }}></i> View Source Code
                    </a>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      )}
    </BaseLayout>
  );
}
