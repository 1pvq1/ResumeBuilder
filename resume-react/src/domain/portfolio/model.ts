import type { IPortfolioItem } from "../portfolio.types";
import type { ContentOrigin } from "../platform/module";
import type { ResumeDocumentId, ResumeSectionId } from "../resume/model";
import type { SourceFingerprint } from "../platform/content-sync";

export interface PortfolioProject extends IPortfolioItem {
  origin: ContentOrigin;
  slug: string;
  featured?: boolean;
  heroImage?: string;
  gallery?: string[];
  relatedPostSlugs?: string[];
  recommendedResumeProfileIds?: import("../resume/model").ResumeProfileId[];
}

export interface PortfolioDraft extends IPortfolioItem {
  slug: string;
  createdAt: string;
  updatedAt: string;
  status: "draft";
  sourceResumeDocumentId: ResumeDocumentId;
  sourceResumeSectionId: ResumeSectionId;
  sourceResumeItemId: string;
  sourceFingerprint: SourceFingerprint;
}
