import { useState } from "react";
import { classNames } from "../../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../../resumeDesign";
import ResumeCollectionLayout from "../ResumeCollectionLayout";
import {
  getCertificateScore,
  getPreviewTargetAttributes,
  getResumeSectionClassName,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

function CertificateImage({ src, alt, printMode }: { src?: string; alt: string; printMode: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) return null;

  return (
    <figure className="p-resume-certificate__media">
      <img
        src={src}
        alt={alt}
        className="p-resume-certificate__image"
        loading={printMode ? "eager" : "lazy"}
        decoding={printMode ? "sync" : "async"}
        onError={() => setFailedSrc(src)}
      />
    </figure>
  );
}

export function ResumeCertificatesView({ resume, printMode, highlightedPreviewTargetId }: ResumeSectionViewProps) {
  const appearance = resolveResumeSectionAppearance(resume.design, "certificates");
  const layout = resolveResumeSectionContentLayout(resume.design, "certificates");

  return (
    <section id="certificates" className={getResumeSectionClassName(printMode)}>
      <ResumeSectionHeading as="h2" glyph="certificates" provider={appearance.iconProvider} className="p-resume-section__title">
        Certificates
      </ResumeSectionHeading>
      {resume.certificates.length ? (
        <ResumeCollectionLayout
          layout={layout === "timeline" ? "vertical" : layout}
          items={resume.certificates}
          getScore={getCertificateScore}
          renderItem={(certificate, certificateIndex, itemClassName) => (
            <article
              key={`${certificate.name}-${certificate.id ?? certificate.time ?? ""}-${certificateIndex}`}
              className={classNames("o-stack", "p-resume-certificate", itemClassName)}
              {...getPreviewTargetAttributes(`certificates.${certificateIndex}.card`, highlightedPreviewTargetId)}
            >
              <CertificateImage src={certificate.img} alt={certificate.name || "Certificate"} printMode={printMode} />
              <div className="o-stack">
                <h3 {...getPreviewTargetAttributes(`certificates.${certificateIndex}.heading`, highlightedPreviewTargetId)}>{certificate.name}</h3>
                <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`certificates.${certificateIndex}.meta`, highlightedPreviewTargetId)}>
                  {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                </p>
              </div>
            </article>
          )}
        />
      ) : (
        <p className="p-resume-hero__meta">No certificates listed for this resume.</p>
      )}
    </section>
  );
}
