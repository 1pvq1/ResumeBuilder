import SkillCard from "./SkillCard";

interface SkillGroupProps {
  title: string;
  skills: {
    title: string;
    list: string[];
    description?: string[];
  }[];
}

export default function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <section>
      <h2>{title}</h2>

      <div className="grid">
        {skills.map((skill) => (
          <SkillCard
            key={skill.title}
            title={skill.title}
            items={skill.list}
            description={skill.description}
          />
        ))}
      </div>
    </section>
  );
}