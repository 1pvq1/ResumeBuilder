import Header from "../../components/minimal/Header";
import SectionAbout from "../../components/minimal/SectionAbout";
import SectionSkills from "../../components/minimal/SectionSkills";
import SectionProjects from "../../components/minimal/SectionProjects";
import SectionExperience from '../../components/minimal/SectionExperience';
import SectionEducation from "../../components/minimal/SectionEducation";
import SectionCertificates from "../../components/minimal/SectionCertificates";
import Footer from '../../components/minimal/Footer';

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