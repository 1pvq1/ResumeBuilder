import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { ThemePreferenceProvider } from "../shared/theme/ThemeProvider";

export default function App() {
  return (
    <ThemePreferenceProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemePreferenceProvider>
  );
}
