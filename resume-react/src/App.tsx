
import './App.css';
import "./styles/resumeHome.css";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// 各版本简历
import SecurityResume from "./positions/sec";
import DevResume from "./positions/dev";
import GeneralResume from "./positions/general";

//
import Footer from './components/minimal/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* start page */}
        <Route path="/" element={<ResumeBuilderHome />} />

        {/* resumes */}
        <Route path="/resume/sec" element={<SecurityResume />} />
        <Route path="/resume/dev" element={<DevResume />} />
        <Route path="/resume/general" element={<GeneralResume />} />
      </Routes>
    </BrowserRouter>
  );
}

export function ResumeBuilderHome() {
  return (
    <>
        <div className="resume-home">
          <h1>Project: Resume Builder</h1>
          <h2>选择简历版本</h2>
          <p>请选择你要查看的求职方向</p>

          <div className="resume-card-container">
            <Link to="/resume/sec" className="resume-card">
              <div className="icon">🛡️</div>
              <h3>安全岗位版</h3>
              <p>Security Resume</p>
            </Link>

            <Link to="/resume/dev" className="resume-card">
              <div className="icon">💻</div>
              <h3>开发岗位版</h3>
              <p>Developer Resume</p>
            </Link>

            <Link to="/resume/general" className="resume-card">
              <div className="icon">📄</div>
              <h3>通用基础版</h3>
              <p>General Template</p>
            </Link>
          </div>
        </div>

      <Footer />
    </>
  );
}


