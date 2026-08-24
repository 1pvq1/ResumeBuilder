import type { ReactNode } from "react";
import { AppPreferencesProvider } from "@app/preferences/AppPreferencesProvider";
import { PlatformWorkspaceProvider } from "@app/workspace/PlatformWorkspaceProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppPreferencesProvider>
      <PlatformWorkspaceProvider>{children}</PlatformWorkspaceProvider>
    </AppPreferencesProvider>
  );
}
