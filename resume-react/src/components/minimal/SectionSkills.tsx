import SkillGroup from "./SkillGroup";
// import { resumeData } from "../../data/resume";
import { resumeData } from "../../data";

type Skill = { title: string; list: string[]; description?: string[] };
type SkillGroupType = { group: string; items: Skill[] } | Skill;

export default function SectionSkills() {
  return (
    <section id="skills">
      <h2>
        <i className="fa-solid fa-wrench"></i> 技能
      </h2>

      {resumeData.skills.map((group) => {
        const g = group as SkillGroupType;
        if ('items' in g) {
          return <SkillGroup key={g.group} title={g.group} skills={g.items} />;
        }

        return <SkillGroup key={g.title} title={g.title} skills={[g]} />;
      })}

    </section>
  );
}