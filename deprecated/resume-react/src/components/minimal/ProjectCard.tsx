import type { CSSProperties } from "react";

interface ProjectCardProps {
  index?: number;
  title: string;
  time?: string;
  tech?: string;
  summary?: string;
  contribution?: string[];
}

type TechTagStyle = CSSProperties & {
  "--i": number;
};

export default function ProjectCard({
  index,
  title,
  time,
  tech,
  summary,
  contribution,
}: ProjectCardProps) {
  return (
    <div className="project-card">

      {/* 标题行 */}
      <div className="project-header">
        <div className="project-left">
          <span className="project-index">
            PROJECT {String(index).padStart(2, "0")}
          </span>
          <span className="project-title">{title}</span>
        </div>
        <div className="project-time">{time}</div>
      </div>

      <div className="cyber-divider"></div>

      {/* 技术栈 */}
      <div className="tech-path">
        {tech?.split(" + ").map((t: string, i: number) => (
          <span key={t} className="tech-tag" style={{ "--i": i } as TechTagStyle}>
            {t}
          </span>
        ))}
      </div>

      <div className="cyber-divider"></div>

      {/* Summary */}
      <p className="project-summary">{summary}</p>

      <div className="cyber-divider"></div>

      {/* Contribution */}
      <ul className="project-contrib">
        {contribution?.map((item: string, index: number) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

    </div>
  );
}
