import type { CSSProperties } from "react";
import type { ColorMode, ThemeId } from "../../content/types";

export type ThemePreference = {
  themeId: ThemeId;
  mode: ColorMode;
  darkness: number;
};

export interface ThemeTokens {
  colors: {
    background: string;
    backgroundMuted: string;
    surface: string;
    surfaceStrong: string;
    text: string;
    textMuted: string;
    accent: string;
    accentStrong: string;
    accentSoft: string;
    border: string;
    borderStrong: string;
    focus: string;
  };
  gradients: {
    hero: string;
  };
  shadow: {
    panel: string;
    hover: string;
  };
  radius: {
    small: string;
    medium: string;
    large: string;
  };
  fonts: {
    body: string;
    display: string;
    mono: string;
  };
}

export type ThemeTokenMap = Record<ThemeId, Record<ColorMode, ThemeTokens>>;

export type ThemeCssVariables = CSSProperties & Record<`--${string}`, string>;
