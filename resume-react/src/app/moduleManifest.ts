import type { AppLocale } from "./preferences/types";
import { getAppUiStrings } from "./i18n/appStrings";
import type { ModuleId } from "../content/types";

export interface PlatformModuleDefinition {
  id: ModuleId;
  label: string;
  shortLabel: string;
  route: string;
  group: "primary" | "featured";
  match: (pathname: string) => boolean;
}

export const platformModules: readonly PlatformModuleDefinition[] = [
  {
    id: "home",
    label: "Home",
    shortLabel: "Home",
    route: "/",
    group: "primary",
    match: (pathname) => pathname === "/",
  },
  {
    id: "resume",
    label: "Resume",
    shortLabel: "Resume",
    route: "/resume",
    group: "primary",
    match: (pathname) => pathname.startsWith("/resume"),
  },
  {
    id: "blog",
    label: "Blog",
    shortLabel: "Blog",
    route: "/blog",
    group: "primary",
    match: (pathname) => pathname.startsWith("/blog"),
  },
  {
    id: "portfolio",
    label: "Portfolio",
    shortLabel: "Portfolio",
    route: "/portfolio",
    group: "featured",
    match: (pathname) => pathname.startsWith("/portfolio"),
  },
  {
    id: "showcase",
    label: "Showcase",
    shortLabel: "Showcase",
    route: "/showcase",
    group: "featured",
    match: (pathname) => pathname.startsWith("/showcase"),
  },
] as const;

export const platformModuleById = Object.fromEntries(
  platformModules.map((module) => [module.id, module]),
) as Record<ModuleId, PlatformModuleDefinition>;

export function getPlatformModule(moduleId: ModuleId) {
  return platformModuleById[moduleId];
}

export function getPlatformModuleByPath(pathname: string) {
  return platformModules.find((module) => module.match(pathname)) ?? platformModuleById.home;
}

export function getPlatformNavItems(locale: AppLocale = "en") {
  const strings = getAppUiStrings(locale);
  return platformModules
    .filter((module) => module.group === "primary")
    .map((module) => ({ to: module.route, label: strings.moduleLabels[module.id] ?? module.label }));
}

export function getFeaturedNavItems(locale: AppLocale = "en") {
  const strings = getAppUiStrings(locale);
  return platformModules
    .filter((module) => module.group === "featured")
    .map((module) => ({ to: module.route, label: strings.moduleLabels[module.id] ?? module.label }));
}

export const primaryNavItems = platformModules
  .filter((module) => module.group === "primary")
  .map((module) => ({ to: module.route, label: module.label })) as readonly { to: string; label: string }[];

export const featuredNavItems = platformModules
  .filter((module) => module.group === "featured")
  .map((module) => ({ to: module.route, label: module.label })) as readonly { to: string; label: string }[];
