import { createTheme } from "@mui/material/styles";

export const devTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#9c27b0" },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff"
    }
  },
  shape: {
    borderRadius: 8
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 }
  }
});
