import { ThemeProvider } from "@mui/material/styles";
import { devTheme } from "./theme";
import Container from "@mui/material/Container";
import { ColorModeContext } from "../../context/ColorModeContext";
import { useContext } from "react";

import "../../styles/material.css"; 

import MaterialHeader from "../../components/material/MaterialHeader";
import MaterialSectionAbout from "../../components/material/MaterialSectionAbout";
import MaterialFooter from "../../components/material/MaterialFooter";
import MaterialSectionSkills from "../../components/material/MaterialSectionSkills";
import MaterialSectionProjects from "../../components/material/MaterialSectionProjects";
import MaterialSectionExperience from "../../components/material/MaterialSectionExperience";
import MaterialSectionEducation from "../../components/material/MaterialSectionEducation";
import MaterialSectionCertificates from "../../components/material/MaterialSectionCertificates";


function DevResume() {
  const { mode } = useContext(ColorModeContext);
  
  return (
    <ThemeProvider theme={devTheme}>
      <div className={`material-theme ${mode === "dark" ? "dark" : ""}`}>
        <MaterialHeader />

        <Container maxWidth="md" sx={{ mt: 3, mb: 3 }}>
          <MaterialSectionAbout />
          <MaterialSectionSkills /> 
          <MaterialSectionProjects/>
          <MaterialSectionExperience /> 
          <MaterialSectionEducation />
          <MaterialSectionCertificates />
        </Container>

        <MaterialFooter /> 
      </div>
    </ThemeProvider>
  );
}

export default DevResume;
