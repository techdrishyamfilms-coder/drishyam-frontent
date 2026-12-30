import { contactEmail, socialProfiles } from "../data/siteData";
import { useEffect, useState } from "react";
import whiteLogo from "../assets/logo/white-logo.svg";
import pinkLogo from "../assets/logo/pink.png";

const defaultMenuItems = [
  { label: "Our Films", href: "/film-details" },
  { label: "Drishyam Films International", href: "/international-films" },
  { label: "Drishyam Play", href: "/drishyam-play" },
  { label: "Let's connect", href: "/contact-us" },
];

export default function SiteHeader({ onNavigate, currentPath, chrome = {} }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 48);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    const closeOnEscape = (event) =>
      event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-is-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const go = (target) => {
    onNavigate(target);
    setMenuOpen(false);
  };
  const menuItems = chrome.menuItems?.length ? chrome.menuItems : defaultMenuItems;
  const defaultLogo = chrome.logoUrl || whiteLogo;

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <button
        className="brand"
        onClick={() => go("/")}
        onMouseEnter={() => setLogoHovered(true)}
        onMouseLeave={() => setLogoHovered(false)}
        onBlur={() => setLogoHovered(false)}
      >
        <img src={logoHovered && !chrome.logoUrl ? pinkLogo : defaultLogo} alt="Drishyam Films" />
      </button>
      <nav aria-label="Primary navigation" />
      <button
        onClick={() => setMenuOpen(true)}
        className="menu-button"
        aria-label="Open menu"
        aria-expanded={menuOpen}
      >
        <span className="hamburger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <button
        className={`menu-scrim ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
      />
      <aside
        className={`side-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="side-top">
          <button type="button" className="side-menu-brand" onClick={() => go("/")} aria-label="Drishyam Films home">
            <img src={defaultLogo} alt="" />
          </button>
          <button type="button" className="side-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            &times;
          </button>
        </div>
        <div className="side-links">
          {menuItems.map((item) => (
            <button key={`${item.label}-${item.href}`} onClick={() => go(item.href)}>{item.label}</button>
          ))}
        </div>
        <div className="side-contact">
          <p>START A CONVERSATION</p>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <div>
            {socialProfiles.map(({ platform, label, href }) => (
              <a key={platform} href={href}>{label.toUpperCase()}</a>
            ))}
          </div>
        </div>
      </aside>
    </header>
  );
}
