import EducationCard from "./EducationCard";
import { resumeData } from "../../data";

export default function SectionEducation() {
  return (
    <section id="education">
      <h2>
        <i className="fa-solid fa-graduation-cap"></i> 教育经历
      </h2>

      {resumeData.education.map((p: any) => (
        <EducationCard key={p.school} {...p} />
      ))}


    </section>
  );
}