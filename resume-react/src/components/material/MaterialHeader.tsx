// src/components/material/MaterialHeader.tsx
import { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Stack,
  useTheme,
  useScrollTrigger
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { alpha } from "@mui/material/styles";
import { ColorModeContext } from "../../context/ColorModeContext";

export default function MaterialHeader() {
  const { mode, toggleMode } = useContext(ColorModeContext);
  const theme = useTheme();
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });

  const navItems = [
    { id: "about", label: "简介" },
    { id: "skills", label: "技能" },
    { id: "projects", label: "项目" },
    { id: "experience", label: "经历" },
    { id: "education", label: "教育" },
    { id: "certs", label: "证书" }
  ];

  const bgColor =
    mode === "dark"
      ? theme.palette.background.paper   // 深色 surface
      : scrolled
        ? theme.palette.primary.main     // Light 下滚动后：实色
        : alpha(theme.palette.background.paper, 0.9); // Light 顶部：半透明

  const fgColor =
    mode === "dark"
      ? theme.palette.text.primary
      : scrolled
        ? theme.palette.primary.contrastText
        : theme.palette.text.primary;

  return (
    <AppBar
      position="sticky"
      elevation={scrolled ? 4 : 0}
      sx={{
        backgroundColor: bgColor,
        color: fgColor,
        backdropFilter: mode === "light" ? "blur(10px)" : "none",
        transition: "background-color 0.2s ease, box-shadow 0.2s ease"
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1}>
          {navItems.map((item) => (
            <Button
              key={item.id}
              href={`#${item.id}`}
              sx={{
                color: "inherit",
                textTransform: "none",
                fontWeight: 600,
                fontSize: 14,
                px: 1.5
              }}
            >
              {item.label}
            </Button>
          ))}
        </Stack>

        <IconButton color="inherit" onClick={toggleMode}>
          {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
