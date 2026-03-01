import ExperienceCard from "./ExperienceCard";
import { resumeData } from "../../data/resume";

export default function SectionExperience() {
  return (
    <section id="experience">
      <h2>
        <i className="fa-solid fa-briefcase"></i> 工作 / 实习经历
      </h2>

      {resumeData.experience.map((p) => (
        <ExperienceCard key={p.company} {...p} />
      ))}
      
    </section>
  );
}