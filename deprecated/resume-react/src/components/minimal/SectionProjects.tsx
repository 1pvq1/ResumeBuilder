import ProjectCard from "./ProjectCard";
import type { IProject } from "../../domain/resume.types";

export default function SectionProjects({ projects }: { projects: IProject[] }) {

  return (
    <section id="projects">
      <h2>
        <i className="fa-solid fa-code"></i> 项目经历
      </h2>

      {/* directly render */}
      {/* {resumeData.projects.map((p) => (
        <ProjectCard key={p.title} {...p} />
      ))} */}

      <div className="project-list">
        {projects.map((project, index) => (
          <div key={project.title} className="project-wrapper">
            <ProjectCard index={index + 1} {...project} />


            {index < projects.length - 1 && (
              <div className="project-divider"></div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}
