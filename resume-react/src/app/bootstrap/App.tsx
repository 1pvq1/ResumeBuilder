import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@app/routing/AppRoutes";
import { AppProviders } from "./AppProviders";
import { createPlatformRuntime } from "./createPlatformRuntime";

export default function App() {
  const [runtime] = useState(createPlatformRuntime);

  return (
    <AppProviders runtime={runtime}>
      <BrowserRouter>
        <AppRoutes runtime={runtime} />
      </BrowserRouter>
    </AppProviders>
  );
}
