import { ThemeProvider } from "@mui/material/styles";
import { devTheme } from "./theme";

import Header from "../../components/Header";
import SectionAbout from "../../components/SectionAbout";
// import SectionSkills from "../../components/SectionSkills";
import SectionProjects from "../../components/SectionProjects";
import SectionExperience from "../../components/SectionExperience";
import SectionEducation from "../../components/SectionEducation";
import SectionCertificates from "../../components/SectionCertificates";
import Footer from "../../components/Footer";

import "../../styles/material.css"; // 可选：补充 Material 风格的自定义 CSS

import MaterialSectionSkills from "../../components/material/MaterialSectionSkills";


function DevResume() {
  return (
    <ThemeProvider theme={devTheme}>
      <div className="material-theme">
        <Header />

        <main className="wrap">
          <SectionAbout />
          {/* <SectionSkills /> */}
          <MaterialSectionSkills /> 
          <SectionProjects />
          <SectionExperience />
          <SectionEducation />
          <SectionCertificates />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default DevResume;
