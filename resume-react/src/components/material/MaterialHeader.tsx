import { useContext } from "react";
import { AppBar, Toolbar, Button, IconButton, Stack } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { ColorModeContext } from "../../context/ColorModeContext";

export default function MaterialHeader() {
  const { mode, toggleMode } = useContext(ColorModeContext);

  const navItems = [
    { id: "about", label: "简介" },
    { id: "skills", label: "技能" },
    { id: "projects", label: "项目" },
    { id: "experience", label: "经历" },
    { id: "education", label: "教育" },
    { id: "certs", label: "证书" }
  ];

  return (
    <AppBar position="sticky" color="primary" elevation={3} sx={{background: "primary.dark", color:"white"}} >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* 左侧导航 */}
        <Stack direction="row" spacing={2}>
          {navItems.map((item) => (
            <Button
              key={item.id}
              color="inherit"
              href={`#${item.id}`}
              sx={{ fontWeight: 600 }}
            >
              {item.label}
            </Button>
          ))}
        </Stack>

        {/* 右侧主题切换 */}
        <IconButton color="inherit" onClick={toggleMode}>
          {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>

      </Toolbar>
    </AppBar>
  );
}
