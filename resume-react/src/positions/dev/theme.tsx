import { createTheme } from "@mui/material/styles";

export const devTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0D47A1", // 更深的工程蓝 
                dark: "#002171", 
                light: "#5472d3" },
    secondary: {
      main: "#7b1fa2",       // 工程紫
      light: "#ae52d4",
      dark: "#4a0072"
    },
    background: {
      default: "#f0f2f5",    // 更柔和的灰白
      paper: "#ffffff"
    },
    text: {
      primary: "#1f2937",    // 深灰（更易读）
      secondary: "#4b5563"
    }
  },

  shape: {
    borderRadius: 10
  },

  typography: {
    fontFamily: "Roboto, Inter, sans-serif",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 }
  },

  spacing: 8
});
