interface EducationCardProps {
  school: string;
  major: string;
  degree: string;
  time: string;
  details?: string[];
}

export default function EducationCard({
  school,
  major,
  degree,
  time,
  details = [],
}: EducationCardProps) {
  return (
    <div className="card wide">
      <h3>{school}</h3>
      <p className="meta">
        {major}｜{degree}｜{time}
      </p>

      {details.length > 0 && (
        <ul>
          {details.map((item, index) => (
            <li key={index}> {item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}