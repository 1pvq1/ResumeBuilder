// src/pages/resume/ResumeViewer.tsx
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useHubViewModel } from "../../viewmodel/useHubViewModel";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import BaseLayout from "../../presentation/layouts/BaseLayout";

// Minimal components
import SectionAbout from "../../components/minimal/SectionAbout";
import SectionSkills from "../../components/minimal/SectionSkills";
import SectionProjects from "../../components/minimal/SectionProjects";
import SectionExperience from "../../components/minimal/SectionExperience";
import SectionEducation from "../../components/minimal/SectionEducation";
import SectionCertificates from "../../components/minimal/SectionCertificates";

// Material components
import MaterialSectionAbout from "../../components/material/MaterialSectionAbout";
import MaterialSectionSkills from "../../components/material/MaterialSectionSkills";
import MaterialSectionProjects from "../../components/material/MaterialSectionProjects";
import MaterialSectionExperience from "../../components/material/MaterialSectionExperience";
import MaterialSectionEducation from "../../components/material/MaterialSectionEducation";
import MaterialSectionCertificates from "../../components/material/MaterialSectionCertificates";

export default function ResumeViewer() {
  const { profileId } = useParams<{ profileId: string }>();
  const { getResumeById } = useHubViewModel();
  const { theme, setTheme } = useAppTheme();

  // Load the target profile data
  const resume = getResumeById(profileId);

  // Set the default theme based on the routing to preserve original user experience
  useEffect(() => {
    if (profileId === "sec" || profileId === "security") {
      setTheme("cyberpunk");
    } else if (profileId === "dev") {
      setTheme("material");
    } else if (profileId === "general") {
      setTheme("minimal");
    }
  }, [profileId, setTheme]);

  return (
    <BaseLayout>
      {theme === "material" ? (
        // Material UI View
        <>
          <MaterialSectionAbout about={resume.about} />
          <MaterialSectionSkills skills={resume.skills} />
          <MaterialSectionProjects projects={resume.projects} />
          <MaterialSectionExperience experience={resume.experience} />
          <MaterialSectionEducation education={resume.education} />
          <MaterialSectionCertificates certificates={resume.certificates} />
        </>
      ) : (
        // CSS-based layouts (Minimal, Cyberpunk, Fluent)
        <div className="wrap">
          <SectionAbout about={resume.about} />
          <SectionSkills skills={resume.skills} />
          <SectionProjects projects={resume.projects} />
          <SectionExperience experience={resume.experience} />
          <SectionEducation education={resume.education} />
          <SectionCertificates certificates={resume.certificates} />
        </div>
      )}
    </BaseLayout>
  );
}
