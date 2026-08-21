import { useEffect, useEffectEvent, useRef, type KeyboardEvent } from "react";
import type {
  ResumeDesignSettings,
  ResumeSectionAppearanceOverride,
  ResumeSectionId,
} from "../../../../../content/types";
import type { ResumeLookInspectorTab, ResumeLookNavigationId, SaveState } from "../../../resume.constants";
import { resumeEditorLookNav } from "../../../resume.constants";
import ResumeDesignSummary from "./ResumeDesignSummary";
import ResumeGlobalAppearancePanel from "./ResumeGlobalAppearancePanel";
import ResumeSectionOverridePanel from "./ResumeSectionOverridePanel";
import { countResumeAppearanceOverrides } from "./lookInspector.state";

const lookTabs: Array<{ id: ResumeLookInspectorTab; label: string }> = [
  { id: "global", label: "Global" },
  { id: "section-overrides", label: "Section Overrides" },
];

export default function ResumeLookInspector({
  design,
  saveState,
  activeTab,
  activeOverrideSectionId,
  onActiveTabChange,
  onActiveNavigationChange,
  onActiveOverrideSectionChange,
  onUpdateDesign,
  onUpdateSectionAppearance,
  onResetSectionAppearance,
  onResetDesign,
}: {
  design: ResumeDesignSettings;
  saveState: SaveState;
  activeTab: ResumeLookInspectorTab;
  activeOverrideSectionId: ResumeSectionId;
  onActiveTabChange: (tab: ResumeLookInspectorTab) => void;
  onActiveNavigationChange: (navigationId: ResumeLookNavigationId) => void;
  onActiveOverrideSectionChange: (sectionId: ResumeSectionId) => void;
  onUpdateDesign: <K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) => void;
  onUpdateSectionAppearance: (sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) => void;
  onResetSectionAppearance: (sectionId: ResumeSectionId) => void;
  onResetDesign: () => void;
}) {
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const activeNavigationRef = useRef<ResumeLookNavigationId>("editor-look-layout");
  const notifyActiveNavigation = useEffectEvent(onActiveNavigationChange);

  useEffect(() => {
    if (activeTab !== "global") {
      return;
    }

    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-look-navigation-id]"))
      .filter((panel) => panel.closest("#resume-look-global-panel"));
    const formViewport = document.getElementById("resume-editor-form-viewport");
    const scrollRoot = formViewport?.classList.contains("pg-resume-editor__form-viewport--split")
      ? formViewport
      : null;
    const observer = new IntersectionObserver((entries) => {
      const visiblePanel = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]?.target as HTMLElement | undefined;
      const navigationId = visiblePanel?.dataset.lookNavigationId as ResumeLookNavigationId | undefined;

      if (navigationId && navigationId !== activeNavigationRef.current) {
        activeNavigationRef.current = navigationId;
        notifyActiveNavigation(navigationId);
      }
    }, { root: scrollRoot, rootMargin: "-18% 0px -62% 0px", threshold: [0.1, 0.4, 0.7] });

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, [activeTab]);

  function selectTab(tab: ResumeLookInspectorTab) {
    onActiveTabChange(tab);
    const navigation = resumeEditorLookNav.find((item) => item.tab === tab);

    if (navigation) {
      onActiveNavigationChange(navigation.id);
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const currentIndex = lookTabs.findIndex((tab) => tab.id === activeTab);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = lookTabs[(currentIndex + direction + lookTabs.length) % lookTabs.length];
    selectTab(nextTab.id);
    window.requestAnimationFrame(() => document.getElementById(`resume-look-tab-${nextTab.id}`)?.focus());
  }

  function handleResetDesign() {
    if (typeof window !== "undefined" && !window.confirm("Reset this resume's appearance settings to their defaults?")) {
      return;
    }

    onResetDesign();
    window.requestAnimationFrame(() => summaryRef.current?.focus());
  }

  return (
    <div className="pg-resume-look-inspector" id="resume-editor-look-surface">
      <div ref={summaryRef} tabIndex={-1}>
        <ResumeDesignSummary design={design} saveState={saveState} overrideCount={countResumeAppearanceOverrides(design)} />
      </div>
      <div className="pg-resume-look-inspector__toolbar">
        <div className="pg-resume-look-inspector__tabs" role="tablist" aria-label="Appearance editing scope">
          {lookTabs.map((tab) => (
            <button
              key={tab.id}
              id={`resume-look-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={tab.id === "global" ? "resume-look-global-panel" : "resume-look-overrides-panel"}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={`c-button ${activeTab === tab.id ? "c-button--primary" : "c-button--secondary"}`}
              onClick={() => selectTab(tab.id)}
              onKeyDown={handleTabKeyDown}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className="c-button c-button--secondary pg-resume-look-inspector__reset" onClick={handleResetDesign}>
          Reset Design
        </button>
      </div>
      {activeTab === "global" ? (
        <ResumeGlobalAppearancePanel design={design} onUpdateDesign={onUpdateDesign} />
      ) : (
        <ResumeSectionOverridePanel
          design={design}
          activeSectionId={activeOverrideSectionId}
          onSelectSection={onActiveOverrideSectionChange}
          onUpdateSectionAppearance={onUpdateSectionAppearance}
          onResetSectionAppearance={onResetSectionAppearance}
        />
      )}
    </div>
  );
}
