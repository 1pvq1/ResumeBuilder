import type { ResumeSemanticIconId } from "./resumeIcon.types";

export function resolveResumeTagIconId(label: string): ResumeSemanticIconId {
  const normalized = label.trim().toLowerCase();

  if (!normalized) return "genericTag";
  if (/(react|vue|angular|html|css|sass|tailwind|ui|frontend)/.test(normalized)) return "frontend";
  if (/(android|ios|swift|kotlin|flutter|react native|mobile)/.test(normalized)) return "mobile";
  if (/(postgres|mysql|sqlite|mongo|redis|database|sql)/.test(normalized)) return "database";
  if (/(aws|azure|gcp|cloud|serverless)/.test(normalized)) return "cloud";
  if (/(security|auth|oauth|jwt|owasp|pentest|penetration|xss|csrf)/.test(normalized)) return "security";
  if (/(test|testing|jest|cypress|playwright|qa|quality)/.test(normalized)) return "testing";
  if (/(docker|kubernetes|terraform|ci\/cd|github actions|linux|bash|tool|figma)/.test(normalized)) return "tooling";
  if (/(platform|microservice|network|api|system)/.test(normalized)) return "platform";
  if (/(node|typescript|javascript|python|java|go|php|ruby|backend)/.test(normalized)) return "backend";

  return "genericTag";
}
