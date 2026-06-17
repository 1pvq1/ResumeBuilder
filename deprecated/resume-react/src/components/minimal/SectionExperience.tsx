import ExperienceCard from "./ExperienceCard";
import type { IExperience } from "../../domain/resume.types";

export default function SectionExperience({ experience }: { experience: IExperience[] }) {
  return (
    <section id="experience">
      <h2>
        <i className="fa-solid fa-briefcase"></i> 工作 / 实习经历
      </h2>

      {experience.map((p) => (
        <ExperienceCard key={p.company} {...p} />
      ))}
      
    </section>
  );
}
