import type { ReactNode, ChangeEvent } from "react";
import { useAppTheme } from "../../viewmodel/ThemeContext";
import type { ThemeType } from "../../viewmodel/ThemeContext";
import styles from "../styles/themes/Minimal.module.css";
import { Link, useLocation } from "react-router-dom";

export default function MinimalLayout({ children }: { children: ReactNode }) {
  const { mode, toggleMode, theme, setTheme } = useAppTheme();
  const location = useLocation();

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as ThemeType);
  };

  return (
    <div className={`${styles.container} ${mode === "dark" ? styles.darkTheme : ""}`}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link to="/" className={location.pathname === "/" ? styles.active : ""}>Home</Link>
          <Link to="/resume/dev" className={location.pathname === "/resume/dev" ? styles.active : ""}>Dev Resume</Link>
          <Link to="/resume/sec" className={location.pathname === "/resume/sec" ? styles.active : ""}>Security Resume</Link>
          <Link to="/resume/general" className={location.pathname === "/resume/general" ? styles.active : ""}>General CV</Link>
          <Link to="/blog" className={location.pathname.startsWith("/blog") ? styles.active : ""}>Blog</Link>
          <Link to="/portfolio" className={location.pathname === "/portfolio" ? styles.active : ""}>Portfolio</Link>

          <div className={styles.navRight}>
            <select 
              value={theme} 
              onChange={handleThemeChange} 
              style={{ marginRight: "12px", padding: "4px 8px", borderRadius: "4px", background: "var(--panel)", color: "var(--text)", border: "1px solid var(--border)" }}
            >
              <option value="minimal">Minimal</option>
              <option value="cyberpunk">Cyberpunk</option>
              <option value="fluent">Fluent</option>
              <option value="material">Material</option>
            </select>
            <button className={styles.themeBtn} onClick={toggleMode}>
              <i className={mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun"}></i>
              {mode === "dark" ? " Light" : " Dark"}
            </button>
          </div>
        </nav>
      </header>
      <main className={styles.wrap}>
        {children}
      </main>
      <footer className={styles.footer}>
        © 2026 Lin An. Designed with Minimal UI.
      </footer>
    </div>
  );
}
