import type { ReactNode } from "react";
import { displayNameModeOptions, placeholderFamilyOptions } from "./config";
import { useAppPreferences } from "./AppPreferencesProvider";
import { usePlatformIdentity } from "../identity/usePlatformIdentity";
import type { DisplayNameMode, PlaceholderFamilyId } from "../identity/types";

function FieldWrapper({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return <label className={className}>{children}</label>;
}

export function PlatformIdentityControls({
  disabled = false,
  variant,
}: {
  disabled?: boolean;
  variant: "settings" | "floating";
}) {
  const { identity, setIdentityPreference } = useAppPreferences();
  const {
    resolvedIdentity,
    resumeCandidates,
    selectedPlaceholderFamily,
  } = usePlatformIdentity();
  const isFloating = variant === "floating";
  const fieldClassName = isFloating ? "p-home-editor__field" : "pg-platform-shell__preferences-field";
  const inputClassName = isFloating ? "p-home-editor__input" : "pg-platform-shell__home-input";
  const helperClassName = isFloating ? "p-home-editor__helper" : "pg-platform-shell__settings-helper";
  const previewClassName = isFloating ? "p-home-editor__identity-preview" : "pg-platform-shell__identity-preview";
  const familyPreview = selectedPlaceholderFamily.previews.join(" · ");

  return (
    <div className={isFloating ? "p-home-editor__section-stack" : "pg-platform-shell__identity-settings"}>
      <div className={isFloating ? "p-home-editor__field-grid" : "pg-platform-shell__home-content-grid"}>
        <FieldWrapper className={fieldClassName}>
          <span className={isFloating ? "p-home-editor__label" : "pg-platform-shell__field-label"}>Name mode</span>
          <select
            className={inputClassName}
            value={identity.mode}
            disabled={disabled}
            onChange={(event) => setIdentityPreference("mode", event.target.value as DisplayNameMode)}
          >
            {displayNameModeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </FieldWrapper>

        <FieldWrapper className={fieldClassName}>
          <span className={isFloating ? "p-home-editor__label" : "pg-platform-shell__field-label"}>Placeholder family</span>
          <select
            className={inputClassName}
            value={identity.placeholderFamilyId}
            disabled={disabled}
            onChange={(event) => setIdentityPreference("placeholderFamilyId", event.target.value as PlaceholderFamilyId)}
          >
            {placeholderFamilyOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </FieldWrapper>

        <FieldWrapper className={`${fieldClassName} ${isFloating ? "p-home-editor__field--wide" : ""}`}>
          <span className={isFloating ? "p-home-editor__label" : "pg-platform-shell__field-label"}>Resume candidate</span>
          <select
            className={inputClassName}
            value={identity.selectedResumeNameCandidateId}
            disabled={disabled || resumeCandidates.length === 0}
            onChange={(event) => {
              setIdentityPreference("selectedResumeNameCandidateId", event.target.value);
              setIdentityPreference("mode", "resume-candidate");
            }}
          >
            <option value="">{resumeCandidates.length > 0 ? "Select a resume-derived name" : "No resume candidates available"}</option>
            {resumeCandidates.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.value} · {candidate.sourceLabel}
              </option>
            ))}
          </select>
        </FieldWrapper>

        <FieldWrapper className={fieldClassName}>
          <span className={isFloating ? "p-home-editor__label" : "pg-platform-shell__field-label"}>Custom display name</span>
          <input
            className={inputClassName}
            value={identity.customDisplayName}
            placeholder="Enter a public display name"
            disabled={disabled}
            onChange={(event) => {
              setIdentityPreference("customDisplayName", event.target.value);
              setIdentityPreference("mode", "custom");
            }}
          />
        </FieldWrapper>

        <FieldWrapper className={fieldClassName}>
          <span className={isFloating ? "p-home-editor__label" : "pg-platform-shell__field-label"}>Nickname</span>
          <input
            className={inputClassName}
            value={identity.nickname}
            placeholder="Optional nickname"
            disabled={disabled}
            onChange={(event) => setIdentityPreference("nickname", event.target.value)}
          />
        </FieldWrapper>
      </div>

      <p className={helperClassName}>
        Placeholder preview: {familyPreview}. Resume drafts rank above built-in profile fallbacks.
      </p>

      <div className={previewClassName} aria-live="polite">
        <div>
          <span className={isFloating ? "p-home-editor__preview-label" : "pg-platform-shell__field-label"}>Resolved public name</span>
          <strong>{resolvedIdentity.displayName}</strong>
        </div>
        <div>
          <span className={isFloating ? "p-home-editor__preview-label" : "pg-platform-shell__field-label"}>Source</span>
          <span>{resolvedIdentity.sourceLabel}</span>
        </div>
        <div>
          <span className={isFloating ? "p-home-editor__preview-label" : "pg-platform-shell__field-label"}>Status</span>
          <span>{resolvedIdentity.isPlaceholder ? "Placeholder active" : "Confirmed selection"}</span>
        </div>
        {resolvedIdentity.nickname ? (
          <div>
            <span className={isFloating ? "p-home-editor__preview-label" : "pg-platform-shell__field-label"}>Nickname</span>
            <span>{resolvedIdentity.nickname}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
