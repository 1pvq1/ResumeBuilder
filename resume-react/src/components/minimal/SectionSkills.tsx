import SkillGroup from "./SkillGroup";
import { resumeData } from "../../data/resume";

export default function SectionSkills() {
  return (
    <section id="skills">
      <h2>
        <i className="fa-solid fa-wrench"></i> 技能
      </h2>

      {resumeData.skills.map((group) => (
        <SkillGroup
          key={group.group}
          title={group.group}
          skills={group.items}
        />
      ))}

    </section>
  );
}