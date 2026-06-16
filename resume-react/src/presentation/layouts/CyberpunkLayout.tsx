import type { ReactNode, ChangeEvent } from "react";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import type { ThemeType } from "../../viewmodel/ThemeContext";
import styles from "../styles/themes/Cyberpunk.module.css";
import { Link, useLocation } from "react-router-dom";

export default function CyberpunkLayout({ children }: { children: ReactNode }) {
  const { mode, toggleMode, theme, setTheme } = useAppTheme();
  const location = useLocation();

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as ThemeType);
  };

  return (
    <div className={`${styles.container} ${mode === "light" ? styles.lightTheme : ""}`}>
      <header>
        <nav>
          <Link to="/" className={location.pathname === "/" ? styles.active : ""}>[ HOME ]</Link>
          <Link to="/resume/dev" className={location.pathname === "/resume/dev" ? styles.active : ""}>[ DEV ]</Link>
          <Link to="/resume/sec" className={location.pathname === "/resume/sec" ? styles.active : ""}>[ SECURITY ]</Link>
          <Link to="/resume/general" className={location.pathname === "/resume/general" ? styles.active : ""}>[ GENERAL ]</Link>
          <Link to="/blog" className={location.pathname.startsWith("/blog") ? styles.active : ""}>[ BLOG ]</Link>
          <Link to="/portfolio" className={location.pathname === "/portfolio" ? styles.active : ""}>[ PORTFOLIO ]</Link>

          <div className={styles.navRight}>
            <select 
              value={theme} 
              onChange={handleThemeChange} 
              style={{ marginRight: "12px", padding: "6px 12px", borderRadius: "8px", background: "var(--panel)", color: "var(--text)", border: "1px solid var(--border)", fontFamily: "monospace" }}
            >
              <option value="minimal">Minimal</option>
              <option value="cyberpunk">Cyberpunk</option>
              <option value="fluent">Fluent</option>
              <option value="material">Material</option>
            </select>
            <button className={styles.themeBtn} onClick={toggleMode}>
              <i className={mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun"}></i>
              {mode === "dark" ? " CYBER_LIGHT" : " CYBER_DARK"}
            </button>
          </div>
        </nav>
      </header>
      <main className={styles.wrap}>
        {children}
      </main>
      <footer className={styles.footer}>
        SYSTEM STATUS: ONLINE // © 2026 LINAN.CYBERPUNK
      </footer>
    </div>
  );
}
