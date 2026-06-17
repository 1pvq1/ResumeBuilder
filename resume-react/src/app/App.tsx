import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { AppPreferencesProvider } from "./preferences/AppPreferencesProvider";

export default function App() {
  return (
    <AppPreferencesProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppPreferencesProvider>
  );
}
