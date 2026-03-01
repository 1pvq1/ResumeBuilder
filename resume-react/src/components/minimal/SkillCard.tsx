interface SkillCardProps {
  title: string;
  items: string[];
  description?: string[];
}

export default function SkillCard({ title, items, description  }: SkillCardProps) {
  return (
    <div className="card skill-card">
      <h3>{title}</h3>

      <div className="pill-group">
        {items.map((item) => (
          <span key={item} className="pill">
            {item}
          </span>
        ))}
      </div>

      {description && (
        <ul className="skill-desc">
          {description.map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>
      )}

    </div>
  );
}