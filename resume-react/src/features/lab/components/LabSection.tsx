import type { ReactNode } from "react";

export function LabSection({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <section className="c-card cp-lab__section"><header className="cp-lab__section-header"><span className="cp-lab__eyebrow">Atlas family</span><h2>{title}</h2><p>{description}</p></header>{children}</section>;
}
