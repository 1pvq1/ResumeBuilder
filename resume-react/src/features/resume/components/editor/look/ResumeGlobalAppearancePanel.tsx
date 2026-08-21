import type {
  ResumeCollectionSectionId,
  ResumeDesignSettings,
  ResumeSectionContentLayout,
} from "../../../../../content/types";
import {
  defaultResumeSectionContentLayouts,
  resumeAvatarShapeOptions,
  resumeAvatarSizeOptions,
  resumeCardPaddingOptions,
  resumeCardRadiusOptions,
  resumeCertificateImageAspectOptions,
  resumeCertificateImageFitOptions,
  resumeCertificateImageSizeOptions,
  resumeCertificateImageSpacingOptions,
  resumeContentWidthOptions,
  resumeExperienceContentLayoutOptions,
  resumeIconProviderOptions,
  resumeSectionContentLayoutOptions,
  resumeSectionSpacingOptions,
  resumeTagDensityOptions,
  resumeTagDisplayModeOptions,
  resumeTagIconProviderOptions,
  resumeTagShapeOptions,
  resumeThemeOptions,
} from "../../../resumeDesign";
import AppearanceChoiceField from "./AppearanceChoiceField";

const defaultLayoutOption = "__default__";

const collectionSections: Array<{ id: ResumeCollectionSectionId; label: string }> = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
];

export default function ResumeGlobalAppearancePanel({
  design,
  onUpdateDesign,
}: {
  design: ResumeDesignSettings;
  onUpdateDesign: <K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) => void;
}) {
  return (
    <div className="pg-resume-look-global-grid" id="resume-look-global-panel" role="tabpanel" aria-labelledby="resume-look-tab-global">
      <section id="editor-look-layout" data-look-navigation-id="editor-look-layout" className="c-card pg-resume-look-panel">
        <header className="pg-resume-look-panel__header">
          <span>Layout</span>
          <p>Theme, reading width, and section rhythm.</p>
        </header>
        <AppearanceChoiceField label="Content Width" value={design.contentWidth} options={resumeContentWidthOptions} preview="width" onSelect={(value) => onUpdateDesign("contentWidth", value)} />
        <AppearanceChoiceField label="Section Spacing" value={design.sectionSpacing} options={resumeSectionSpacingOptions} preview="spacing" onSelect={(value) => onUpdateDesign("sectionSpacing", value)} />
      </section>

      <section id="editor-look-components" data-look-navigation-id="editor-look-components" className="c-card pg-resume-look-panel">
        <header className="pg-resume-look-panel__header">
          <span>Card System</span>
          <p>Theme, card treatment, and profile presentation.</p>
        </header>
        <div className="pg-resume-look-choice-grid pg-resume-look-choice-grid--card-system">
          <AppearanceChoiceField label="Resume Theme" value={design.themeId} options={resumeThemeOptions} preview="theme" onSelect={(value) => onUpdateDesign("themeId", value)} />
          <AppearanceChoiceField label="Card Padding" value={design.cardPadding} options={resumeCardPaddingOptions} preview="card-padding" onSelect={(value) => onUpdateDesign("cardPadding", value)} />
          <AppearanceChoiceField label="Card Radius" value={design.cardRadius} options={resumeCardRadiusOptions} preview="radius" onSelect={(value) => onUpdateDesign("cardRadius", value)} />
          <AppearanceChoiceField label="Avatar Size" value={design.avatarSize} options={resumeAvatarSizeOptions} preview="avatar" onSelect={(value) => onUpdateDesign("avatarSize", value)} />
          <AppearanceChoiceField label="Avatar Shape" value={design.avatarShape} options={resumeAvatarShapeOptions} preview="avatar" onSelect={(value) => onUpdateDesign("avatarShape", value)} />
        </div>
        <div className="pg-resume-look-panel__subsection">
          <div>
            <h3>Certificate Media</h3>
            <p>Set a consistent image treatment for every certificate in this resume.</p>
          </div>
          <div className="pg-resume-look-choice-grid pg-resume-look-choice-grid--certificate-media">
            <AppearanceChoiceField
              label="Image Size"
              value={design.certificateMedia.size}
              options={resumeCertificateImageSizeOptions}
              preview="certificate-media"
              onSelect={(size) => onUpdateDesign("certificateMedia", { ...design.certificateMedia, size })}
            />
            <AppearanceChoiceField
              label="Image Spacing"
              value={design.certificateMedia.spacing}
              options={resumeCertificateImageSpacingOptions}
              preview="certificate-media"
              onSelect={(spacing) => onUpdateDesign("certificateMedia", { ...design.certificateMedia, spacing })}
            />
            <AppearanceChoiceField
              label="Image Fit"
              value={design.certificateMedia.fit}
              options={resumeCertificateImageFitOptions}
              preview="certificate-media"
              onSelect={(fit) => onUpdateDesign("certificateMedia", { ...design.certificateMedia, fit })}
            />
            <AppearanceChoiceField
              label="Aspect Treatment"
              value={design.certificateMedia.aspect}
              options={resumeCertificateImageAspectOptions}
              preview="certificate-media"
              onSelect={(aspect) => onUpdateDesign("certificateMedia", { ...design.certificateMedia, aspect })}
            />
          </div>
        </div>
      </section>

      <section id="editor-look-content-layouts" data-look-navigation-id="editor-look-content-layouts" className="c-card pg-resume-look-panel pg-resume-look-panel--wide">
        <header className="pg-resume-look-panel__header">
          <span>Section Composition</span>
          <p>Choose the card composition used by each repeated-content section.</p>
        </header>
        <div className="pg-resume-look-layout-options">
          {collectionSections.map((section) => {
            const options = section.id === "experience" ? resumeExperienceContentLayoutOptions : resumeSectionContentLayoutOptions;
            const currentLayout = design.sectionContentLayouts[section.id] ?? defaultLayoutOption;
            const defaultLayout = defaultResumeSectionContentLayouts[section.id];

            return (
              <AppearanceChoiceField
                key={section.id}
                label={`${section.label} Layout`}
                value={currentLayout}
                preview="composition"
                options={[
                  { id: defaultLayoutOption, label: `Default (${defaultLayout})` },
                  ...options,
                ]}
                onSelect={(value) => {
                  const remainingLayouts = { ...design.sectionContentLayouts };
                  delete remainingLayouts[section.id];
                  onUpdateDesign("sectionContentLayouts", value === defaultLayoutOption
                    ? remainingLayouts
                    : { ...design.sectionContentLayouts, [section.id]: value as ResumeSectionContentLayout });
                }}
              />
            );
          })}
        </div>
      </section>

      <section id="editor-look-tags" data-look-navigation-id="editor-look-tags" className="c-card pg-resume-look-panel">
        <header className="pg-resume-look-panel__header">
          <span>Tags</span>
          <p>Tag shape, density, and label treatment.</p>
        </header>
        <AppearanceChoiceField label="Tag Shape" value={design.tagShape} options={resumeTagShapeOptions} preview="tag" onSelect={(value) => onUpdateDesign("tagShape", value)} />
        <AppearanceChoiceField label="Tag Density" value={design.tagDensity} options={resumeTagDensityOptions} preview="tag" onSelect={(value) => onUpdateDesign("tagDensity", value)} />
        <AppearanceChoiceField label="Tag Display" value={design.tagDisplayMode} options={resumeTagDisplayModeOptions} preview="tag-display" onSelect={(value) => onUpdateDesign("tagDisplayMode", value)} />
        <AppearanceChoiceField label="Tag Icon Provider" value={design.tagIconProvider} options={resumeTagIconProviderOptions} preview="icon" onSelect={(value) => onUpdateDesign("tagIconProvider", value)} />
      </section>

      <section id="editor-look-icons" data-look-navigation-id="editor-look-icons" className="c-card pg-resume-look-panel">
        <header className="pg-resume-look-panel__header">
          <span>Icons</span>
          <p>Use one icon language across the resume.</p>
        </header>
        <AppearanceChoiceField label="Heading Icon Provider" value={design.iconProvider} options={resumeIconProviderOptions} preview="icon" onSelect={(value) => onUpdateDesign("iconProvider", value)} />
      </section>
    </div>
  );
}
