interface ExperienceCardProps {
  company: string;
  role: string;
  time: string;
  summary: string;
  details: string[];
}

export default function ExperienceCard({
  company,
  role,
  time,
  summary,
  details,
}: ExperienceCardProps) {
  return (
    <div className="card wide">
      <h3>{company}</h3>
      <p className="meta">{role}｜{time}</p>
      <p>{summary}</p>

      <ul>
        {details.map((item, index) => (
          <li key={index}> {item}</li>
        ))}
      </ul>
    </div>
  );
}