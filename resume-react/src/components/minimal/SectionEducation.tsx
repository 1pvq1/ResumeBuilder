import EducationCard from "./EducationCard";
import type { IEducation } from "../../domain/resume.types";

export default function SectionEducation({ education }: { education: IEducation[] }) {
  return (
    <section id="education">
      <h2>
        <i className="fa-solid fa-graduation-cap"></i> 教育经历
      </h2>

      {education.map((p) => (
        <EducationCard key={p.school} {...p} />
      ))}


    </section>
  );
}
