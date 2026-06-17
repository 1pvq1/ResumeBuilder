// src/presentation/styles/themeMui.ts
import { createTheme } from "@mui/material/styles";

export const devTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1565c0",
      light: "#5e92f3",
      dark: "#003c8f",
      contrastText: "#ffffff"
    },
    background: {
      default: "#f3f4f6",
      paper: "#ffffff"
    },
    text: {
      primary: "#111827",
      secondary: "#4b5563"
    },
    divider: "#e5e7eb"
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily: `"Noto Sans SC", "Inter", "Roboto", "system-ui", -apple-system, BlinkMacSystemFont, sans-serif`,
    h4: { fontSize: "1.4rem", fontWeight: 700 },
    h5: { fontSize: "1.15rem", fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    body1: { fontSize: "0.95rem", lineHeight: 1.6 },
    body2: { fontSize: "0.85rem", lineHeight: 1.5 }
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 4px rgba(15,23,42,0.12)"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 10,
          border: "1px solid #e5e7eb"
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 10,
          border: "1px solid #e5e7eb"
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 22,
          fontSize: 12,
          borderRadius: 6,
          margin: 2
        }
      }
    }
  }
});

export const devDarkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#58a6ff",
      light: "#79c0ff",
      dark: "#1f6feb",
      contrastText: "#0a0a0a"
    },
    background: {
      default: "#0d1117",
      paper: "#1e242c"
    },
    text: {
      primary: "#e6edf3",
      secondary: "#9da5b4"
    },
    divider: "#2a2f36"
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily: `"Noto Sans SC", "Inter", "Roboto", "system-ui", -apple-system, BlinkMacSystemFont, sans-serif`,
    h4: { fontSize: "1.4rem", fontWeight: 700 },
    h5: { fontSize: "1.15rem", fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    body1: { fontSize: "0.95rem", lineHeight: 1.6 },
    body2: { fontSize: "0.85rem", lineHeight: 1.5 }
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#161b22",
          color: "#e6edf3",
          boxShadow: "0 2px 6px rgba(0,0,0,0.5)"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#1e242c",
          borderRadius: 10,
          border: "1px solid #2a2f36"
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#1e242c",
          borderRadius: 10,
          border: "1px solid #2a2f36"
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(88,166,255,0.15)",
          color: "#58a6ff",
          borderColor: "rgba(88,166,255,0.3)",
          height: 22,
          fontSize: 12,
          borderRadius: 6,
          margin: 2
        }
      }
    }
  }
});
