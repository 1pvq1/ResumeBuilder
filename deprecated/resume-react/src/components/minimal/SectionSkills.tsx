import SkillGroup from "./SkillGroup";
import type { ISkillGroup } from "../../domain/resume.types";

export default function SectionSkills({ skills }: { skills: ISkillGroup[] }) {
  return (
    <section id="skills">
      <h2>
        <i className="fa-solid fa-wrench"></i> 技能
      </h2>

      {skills.map((g) => (
        <SkillGroup key={g.group} title={g.group} skills={g.items} />
      ))}

    </section>
  );
}
