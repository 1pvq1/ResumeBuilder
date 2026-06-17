// src/presentation/layouts/BaseLayout.tsx
import React from "react";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import MinimalLayout from "./MinimalLayout";
import CyberpunkLayout from "./CyberpunkLayout";
import FluentLayout from "./FluentLayout";
import MaterialLayout from "./MaterialLayout";

export default function BaseLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useAppTheme();

  switch (theme) {
    case "cyberpunk":
      return <CyberpunkLayout>{children}</CyberpunkLayout>;
    case "fluent":
      return <FluentLayout>{children}</FluentLayout>;
    case "material":
      return <MaterialLayout>{children}</MaterialLayout>;
    case "minimal":
    default:
      return <MinimalLayout>{children}</MinimalLayout>;
  }
}
