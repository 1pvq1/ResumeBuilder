import type { ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { devTheme, devDarkTheme } from "../styles/themeMui";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import type { ThemeType } from "../../viewmodel/ThemeContext";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Stack,
  Container,
  Box,
  Select,
  MenuItem,
  FormControl,
  useScrollTrigger,
  type SelectChangeEvent
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { Link, useLocation } from "react-router-dom";

export default function MaterialLayout({ children }: { children: ReactNode }) {
  const { mode, toggleMode, theme, setTheme } = useAppTheme();
  const location = useLocation();
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });

  const activeThemeObj = mode === "dark" ? devDarkTheme : devTheme;

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/resume/dev", label: "Dev" },
    { to: "/resume/sec", label: "Security" },
    { to: "/resume/general", label: "General" },
    { to: "/blog", label: "Blog" },
    { to: "/portfolio", label: "Portfolio" }
  ];

  return (
    <ThemeProvider theme={activeThemeObj}>
      <Box
        sx={{
          backgroundColor: activeThemeObj.palette.background.default,
          color: activeThemeObj.palette.text.primary,
          minHeight: "100vh",
          transition: "background-color 0.2s ease, color 0.2s ease"
        }}
      >
        <AppBar
          position="sticky"
          elevation={scrolled ? 4 : 0}
          sx={{
            backgroundColor: activeThemeObj.palette.background.paper,
            color: activeThemeObj.palette.text.primary,
            borderBottom: "1px solid",
            borderColor: activeThemeObj.palette.divider,
            backdropFilter: "blur(10px)",
            backgroundImage: "none"
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1}>
              {navItems.map((item) => {
                const isActive = location.pathname === item.to || (item.to !== "/" && location.pathname.startsWith(item.to));
                return (
                  <Button
                    key={item.to}
                    component={Link}
                    to={item.to}
                    sx={{
                      color: isActive ? "primary.main" : "inherit",
                      textTransform: "none",
                      fontWeight: isActive ? 700 : 600,
                      fontSize: 14,
                      px: 1.5,
                      borderBottom: isActive ? "2px solid" : "none",
                      borderColor: "primary.main",
                      borderRadius: 0
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              <FormControl size="small" variant="outlined">
                <Select
                  value={theme}
                  onChange={(e: SelectChangeEvent<ThemeType>) => setTheme(e.target.value as ThemeType)}
                  sx={{
                    height: 32,
                    fontSize: 13,
                    borderRadius: 1,
                    backgroundColor: activeThemeObj.palette.background.paper,
                    color: activeThemeObj.palette.text.primary
                  }}
                >
                  <MenuItem value="minimal">Minimal</MenuItem>
                  <MenuItem value="cyberpunk">Cyberpunk</MenuItem>
                  <MenuItem value="fluent">Fluent</MenuItem>
                  <MenuItem value="material">Material</MenuItem>
                </Select>
              </FormControl>

              <IconButton color="inherit" onClick={toggleMode}>
                {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ mt: 3, pb: 6 }}>
          {children}
        </Container>

        <Box
          component="footer"
          sx={{
            py: 4,
            textAlign: "center",
            borderTop: "1px solid",
            borderColor: activeThemeObj.palette.divider,
            color: activeThemeObj.palette.text.secondary,
            fontSize: 13,
            backgroundColor: activeThemeObj.palette.background.paper
          }}
        >
          © 2026 Lin An. Material UI Portfolio Hub.
        </Box>
      </Box>
    </ThemeProvider>
  );
}
