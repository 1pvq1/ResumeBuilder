import { Outlet } from "react-router-dom";
import { resumeModule } from "../application/resumeRuntime";
import { ResumeModuleContext } from "./resumeModule.context";

export default function ResumeFeatureBoundary() {
  return <ResumeModuleContext.Provider value={resumeModule}><Outlet /></ResumeModuleContext.Provider>;
}
