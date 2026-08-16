import type { IconType } from "react-icons";
import {
  SiAndroid,
  SiApple,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiFlutter,
  SiGithub,
  SiGit,
  SiGooglecloud,
  SiJetpackcompose,
  SiJavascript,
  SiKotlin,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSwift,
  SiTypescript,
} from "react-icons/si";

const brandIconByTag: Record<string, IconType> = {
  android: SiAndroid,
  "android studio": SiAndroid,
  "jetpack compose": SiJetpackcompose,
  ios: SiApple,
  apple: SiApple,
  swift: SiSwift,
  swiftui: SiSwift,
  kotlin: SiKotlin,
  react: SiReact,
  "react.js": SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  "node.js": SiNodedotjs,
  node: SiNodedotjs,
  fastapi: SiFastapi,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  mongo: SiMongodb,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  linux: SiLinux,
  git: SiGit,
  github: SiGithub,
  figma: SiFigma,
  flutter: SiFlutter,
  "google cloud": SiGooglecloud,
  gcp: SiGooglecloud,
};

function normalizeTagLabel(label: string) {
  return label.trim().replace(/\s+/g, " ").toLowerCase();
}

export function resolveResumeBrandIcon(label: string): IconType | null {
  return brandIconByTag[normalizeTagLabel(label)] ?? null;
}
