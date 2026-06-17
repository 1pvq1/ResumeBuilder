import { useContext } from "react";
import { ColorModeContext } from "../../context/ColorModeContext";


export default function Header() {
  const { mode, toggleMode } = useContext(ColorModeContext);

  return (
    <header>
      <nav>
        <a href="#about" className="active">简介</a>
        <a href="#skills">技能</a>
        <a href="#projects">项目</a>
        <a href="#experience">经历</a>
        <a href="#education">教育</a>
        <a href="#certs">证书</a>

        <div className="nav-right">
          <button className="theme-btn" onClick={toggleMode}>
            <i className={mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun"}></i>
            {/* {mode === "dark" ? " 切换到浅色" : " 切换到深色"} */}
          </button>
        </div>
      </nav>
    </header>
  );
}