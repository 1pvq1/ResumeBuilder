import { useState } from 'react'

import Header from "../../components/Header";
import SectionAbout from "../../components/SectionAbout";
import SectionSkills from "../../components/SectionSkills";
import SectionProjects from "../../components/SectionProjects";
import SectionExperience from '../../components/SectionExperience';
import SectionEducation from "../../components/SectionEducation";
import SectionCertificates from "../../components/SectionCertificates";
import Footer from '../../components/Footer';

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