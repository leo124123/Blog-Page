import { useEffect, useState } from "react";
import { Twitter, Rss, Sun, Moon } from "lucide-react";
import "../Footer.css";

export default function Footer() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="logo">
          <div className="logo-icon"></div>
          <h2>everyday ux</h2>
        </div>

        <nav className="footer-nav">
          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About & mission</a></li>
            <li><a href="#">All posts</a></li>
            <li><a href="#">Topics</a></li>
            <li><a href="#">Membership</a></li>
            <li><Twitter className="icon" /></li>
            <li><Rss className="icon" /></li>
          </ul>

          <ul className="footer-tags">
            <li>AI</li>
            <li>Career</li>
            <li>Collaboration</li>
            <li>Design process</li>
            <li>Emotional intelligence</li>
            <li>Figma</li>
            <li>Leadership</li>
            <li>Mindset</li>
            <li>Popular</li>
          </ul>
        </nav>
      </div>

      <div className="footer-right">
        <button onClick={toggleTheme} className="theme-btn">
          {theme === "dark" ? (
            <>
              <Sun className="icon sun" />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon className="icon moon" />
              <span>Dark</span>
            </>
          )}
        </button>

        <div className="footer-bottom">
          <p>©2025 everyday ux.</p>
        </div>
      </div>
    </footer>
  );
}