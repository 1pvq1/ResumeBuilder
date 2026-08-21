import { useEffect, useState } from "react";
import { classNames } from "../../../../../shared/lib/classNames";

export const certificateImageSamples = [
  { label: "Abstract nature", path: "/assets/samples/Abstract%20-%20Nature.jpg" },
  { label: "Anime landscape", path: "/assets/samples/Anime%20-%20Landscape.jpeg" },
  { label: "Anime city", path: "/assets/samples/Anime-City-Night.png" },
  { label: "Ghost in the Shell", path: "/assets/samples/wp1843939-ghost-in-the-shell-wallpapers.jpg" },
] as const;

export default function CertificateImagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [value]);

  return (
    <div className="pg-resume-editor__certificate-media-picker">
      <div className="pg-resume-editor__certificate-media-preview" aria-live="polite">
        {value && !hasImageError ? (
          <img src={value} alt="Certificate media preview" onError={() => setHasImageError(true)} />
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
