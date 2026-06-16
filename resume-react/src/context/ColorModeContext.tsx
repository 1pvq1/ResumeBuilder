/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";

interface ColorModeContextProps {
  mode: "dark" | "light";
  toggleMode: () => void;
}

export const ColorModeContext = createContext<ColorModeContextProps>({
  mode: "dark",
  toggleMode: () => {},
});

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("color-mode") as "dark" | "light") || "dark";
  });

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // body class sync
  useEffect(() => {
    if (mode === "light") {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
    localStorage.setItem("color-mode", mode);
  }, [mode]);

  return (
    <ColorModeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ColorModeContext.Provider>
  );
}

