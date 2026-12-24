import NewsletterSection from "../sections/NewsletterSection";
import { contactEmail, socialProfiles } from "../data/siteData";
import TicketButton from "./TicketButton";
import pinkLogo from "../assets/logo/pink.png";

const socialLinks = [
  ...socialProfiles,
  { platform: "Wikipedia", label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Drishyam_Films" },
];

const SocialIcon = ({ platform }) =>
  platform === "instagram" ? (
    <svg className="social-icon-instagram" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
    </svg>
  ) : platform === "linkedin" ? (
    <svg className="social-icon-linkedin" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.3ZM5.34 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.57V8.98H3.56v11.47Z" />
    </svg>
  ) : platform === "Wikipedia" ? (
    <svg className="social-icon-wikipedia" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path className="social-icon-wikipedia-mark" d="M5.2 7.4h1.35l2.25 6.8 1.55-4.55-.75-2.25H8.9v-.8h4.15v.8h-1.2l2.15 6.8 2.15-6.8h-1.05v-.8h3.7v.8h-1.1l-3.4 9.35h-.9l-1.9-5.45-1.9 5.45h-.9L6.1 8.2H5.2v-.8Z" />
    </svg>
  ) : (
    <svg className="social-icon-youtube" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path className="social-icon-play" d="m10 9 5 3-5 3Z" />
    </svg>
  );

export default function SiteFooter({ onNavigate }) {
  const link = (event, target) => {
    event.preventDefault();
    onNavigate(target);
  };
  return (
    <footer className="cinema-footer compact-footer">
      <div className="footer-layout">
        <div className="footer-top">
          <div className="footer-brand footer-logo">
            <img src={pinkLogo} alt="Drishyam Films" />
          </div>
          <a className="footer-mail" href={`mailto:${contactEmail}`}>
            {contactEmail} <span>↗</span>
          </a>
        </div>
        <div className="footer-columns">
          <div>
            <span className="footer-label">EXPLORE</span>
            <a
              href="/film-details"
              onClick={(e) => link(e, "/film-details")}
            >
              Our Films
            </a>
            <a
              href="/international-films"
              onClick={(e) => link(e, "/international-films")}
            >
              Drishyam Films International
            </a>
            <a href="/drishyam-play" onClick={(e) => link(e, "/drishyam-play")}>
              Drishyam Play
            </a>
            <a href="/contact-us" onClick={(e) => link(e, "/contact-us")}>
              Let&apos;s connect
            </a>
          </div>
          <div>
            <span className="footer-label">CONNECT</span>
            {socialLinks.map(({ platform, label, href }) => (
              <a key={platform} className="footer-social-link" href={href}>
                <SocialIcon platform={platform} />
                {label}
              </a>
            ))}
          </div>
          <NewsletterSection />
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 DRISHYAM FILMS. ALL RIGHTS RESERVED.</p>
        <TicketButton
          type="button"
          className="footer-scroll-ticket"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="ticket-label">SCROLL TO BEGIN</span>
          <i aria-hidden="true">&uarr;</i>
        </TicketButton>
      </div>
    </footer>
  );
}
