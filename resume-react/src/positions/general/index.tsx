import { useState } from 'react'

import Header from "../../components/minimal/Header";
import SectionAbout from "../../components/minimal/SectionAbout";
import SectionSkills from "../../components/minimal/SectionSkills";
import SectionProjects from "../../components/minimal/SectionProjects";
import SectionExperience from '../../components/minimal/SectionExperience';
import SectionEducation from "../../components/minimal/SectionEducation";
import SectionCertificates from "../../components/minimal/SectionCertificates";
import Footer from '../../components/minimal/Footer';

import '../../App.css'

function GeneralResume() {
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

        {/* 这里未来会逐步加入其他 相关组件 */}
      </main>

      <Footer />

    </>
  );
}

export default GeneralResume