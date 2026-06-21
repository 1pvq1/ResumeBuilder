import { resumeSectionNav } from "../../config";

export default function ResumeSectionNav() {
  return (
    <nav className="c-resume-anchor-nav" aria-label="Resume sections">
      {resumeSectionNav.map((section) => (
        <a key={section.id} href={`#${section.id}`} className="c-resume-anchor-nav__link">
          {section.label}
        </a>
      ))}
    </nav>
  );
}
