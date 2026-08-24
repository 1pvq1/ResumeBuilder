import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@app/routing/AppRoutes";
import { AppProviders } from "./AppProviders";

export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  );
}
