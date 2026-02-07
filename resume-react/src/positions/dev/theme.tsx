import { createTheme } from "@mui/material/styles";

export const devTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1565c0",       // 更深的工程蓝
      light: "#5e92f3",
      dark: "#003c8f"
    },
    secondary: {
      main: "#7b1fa2",       // 工程紫
      light: "#ae52d4",
      dark: "#4a0072"
    },
    background: {
      default: "#f3f4f6",    // 更柔和的灰白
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
