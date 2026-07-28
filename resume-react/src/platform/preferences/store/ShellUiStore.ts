import { createObservableStore } from "./createObservableStore";

export interface ShellUiState {
  isUtilityRailOpen: boolean;
  isSettingsPanelOpen: boolean;
  activeSettingsSection: import("@app/preferences/types").SettingsSectionId;
}

export function createShellUiStore() {
  return createObservableStore<ShellUiState>({
    isUtilityRailOpen: false,
    isSettingsPanelOpen: false,
    activeSettingsSection: "appearance",
  });
}
