import { ThemeProvider } from "@mui/material/styles";
import { devTheme } from "./theme";
import Container from "@mui/material/Container";

// import Header from "../../components/Header";
// import SectionAbout from "../../components/SectionAbout";
// import SectionSkills from "../../components/SectionSkills";
// import SectionProjects from "../../components/SectionProjects";
// import SectionExperience from "../../components/SectionExperience";
// import SectionEducation from "../../components/SectionEducation";
// import SectionCertificates from "../../components/SectionCertificates";
// import Footer from "../../components/Footer";

import "../../styles/material.css"; // 可选：补充 Material 风格的自定义 CSS

import MaterialHeader from "../../components/material/MaterialHeader";
import MaterialSectionAbout from "../../components/material/MaterialSectionAbout";
import MaterialFooter from "../../components/material/MaterialFooter";
import MaterialSectionSkills from "../../components/material/MaterialSectionSkills";
import MaterialSectionProjects from "../../components/material/MaterialSectionProjects";
import MaterialSectionExperience from "../../components/material/MaterialSectionExperience";
import MaterialSectionEducation from "../../components/material/MaterialSectionEducation";
import MaterialSectionCertificates from "../../components/material/MaterialSectionCertificates";


function DevResume() {
  return (
    <ThemeProvider theme={devTheme}>
      <div className="material-theme">
        {/* <Header /> */}
        <MaterialHeader />

        <Container maxWidth="md" sx={{ mt: 3, mb: 3 }}>
          {/* <SectionAbout /> */}
          <MaterialSectionAbout />
          {/* <SectionSkills /> */}
          <MaterialSectionSkills /> 
          {/* <SectionProjects /> */}
          <MaterialSectionProjects/>
          {/* <SectionExperience /> */}
          <MaterialSectionExperience /> 
          {/* <SectionEducation /> */}
          <MaterialSectionEducation />
          {/* <SectionCertificates /> */}
          <MaterialSectionCertificates />
        </Container>

        {/* <Footer /> */}
        <MaterialFooter /> 
      </div>
    </ThemeProvider>
  );
}

export default DevResume;
