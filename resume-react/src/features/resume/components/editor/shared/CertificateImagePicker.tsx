import { useState } from "react";
import { classNames } from "../../../../../shared/lib/classNames";
import { certificateImageSamples } from "./certificateImageSamples";

export default function CertificateImagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [failedImageValue, setFailedImageValue] = useState<string | null>(null);
  const hasImageError = failedImageValue === value;

  return (
    <div className="pg-resume-editor__certificate-media-picker">
      <div className="pg-resume-editor__certificate-media-preview" aria-live="polite">
        {value && !hasImageError ? (
          <img src={value} alt="Certificate media preview" onError={() => setFailedImageValue(value)} />
        ) : (
          <p>{value ? "Image could not be loaded." : "No certificate image selected."}</p>
        )}
        {value ? (
          <button type="button" className="c-button c-button--secondary" onClick={() => onChange("")}>
            Clear image
          </button>
        ) : null}
      </div>

      <div className="pg-resume-editor__certificate-samples">
        <span className="pg-resume-editor__field-label">Sample images</span>
        <div className="pg-resume-editor__certificate-sample-list" role="group" aria-label="Certificate sample images">
          {certificateImageSamples.map((sample) => (
            <button
              key={sample.path}
              type="button"
              className={classNames(
                "pg-resume-editor__certificate-sample",
                sample.path === value && "pg-resume-editor__certificate-sample--selected",
              )}
              aria-pressed={sample.path === value}
              onClick={() => onChange(sample.path)}
            >
              <img src={sample.path} alt="" />
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
