import { createContext, useContext } from "react";
import type { ResumeModule } from "../application/ResumeModule";

export const ResumeModuleContext = createContext<ResumeModule | null>(null);

export function useResumeModule(): ResumeModule {
  const module = useContext(ResumeModuleContext);
  if (!module) throw new Error("ResumeModule is unavailable outside the resume route.");
  return module;
}
