import { useContext } from "react";
import { PlatformWorkspaceContext } from "./platformWorkspace.context";

export function usePlatformWorkspace() {
  const context = useContext(PlatformWorkspaceContext);

  if (!context) {
    throw new Error("usePlatformWorkspace must be used inside PlatformWorkspaceProvider.");
  }

  return context;
}
