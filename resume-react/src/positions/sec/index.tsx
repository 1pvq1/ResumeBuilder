import Header from "../../components/Header";
import SectionAbout from "../../components/SectionAbout";
import SectionSkills from "../../components/SectionSkills";
import SectionProjects from "../../components/SectionProjects";
import SectionExperience from '../../components/SectionExperience';
import SectionEducation from "../../components/SectionEducation";
import SectionCertificates from "../../components/SectionCertificates";
import Footer from '../../components/Footer';

import '../../App.css'
import "../../styles/cyber.css";

function SecResume() {
  return (
    <>
      <Header />

      <main className="wrap">
        <SectionAbout />
        <SectionSkills />
        <SectionProjects />
        <SectionExperience />
        <SectionEducation />
        <SectionCertificates />

        {/* Other related components will be gradually added here in the future */}
      </main>

      <Footer />

    </>
  );
}

export default SecResume