import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Github, Linkedin, Download, Menu, X, ArrowUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const navigation = [
  { label: "About", to: "/about" },
  { label: "Work", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
] as const;
export function SocialLinks({ text = true }: { text?: boolean }) {
  return (
    <>
      <a
        className="social-link"
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        title="GitHub"
      >
        <Github size={14} />
        {text && "GitHub"}
      </a>
      <a
        className="social-link"
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        title="LinkedIn"
      >
        <Linkedin size={14} />
        {text && "LinkedIn"}
      </a>
      <a className="social-link" href={`mailto:${profile.email}`} title="Email Latika">
        <Mail size={14} />
        {text && "Email"}
      </a>
    </>
  );
}
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          Latika Madankar<span className="brand-period">.</span>
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              data-active={pathname === item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild variant="ghost" size="icon" className="social-icon">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="social-icon">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin />
            </a>
          </Button>
          <Button asChild variant="outline" size="sm" className="resume-nav">
            <Link to="/resume">
              Resume
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link to="/resume" onClick={() => setMenuOpen(false)}>
            Resume
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-brand">
            Latika Madankar
          </Link>
          <p className="footer-tagline">Built with curiosity.</p>
        </div>
        <div className="footer-socials">
          <SocialLinks />
          <Link to="/resume" className="social-link">
            Resume
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Latika Madankar</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
          aria-label="Back to top"
          title="Back to top"
        >
          Back to top <ArrowUp size={12} />
        </Button>
      </div>
    </footer>
  );
}
