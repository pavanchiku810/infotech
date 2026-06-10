import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const footerSections = [
  {
    title: "Products",
    links: [
      { name: "AutoSocial™", path: "/autosocial" },
      { name: "AutoVoice™", path: "/autovoice" },
      { name: "AutoIntel™", path: "/autointel" },
      { name: "AutoZipFarming™", path: "/claim-zip" },
      { name: "LeadFinder™", path: "/lead-finder" },
      { name: "AutoBlog™", path: "/autoblog" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "For Agents", path: "/the-problem" },
      { name: "For Brokers", path: "/full-loop" },
      { name: "MLS Markets", path: "/mls-markets" },
      { name: "Pricing", path: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Blog", path: "/blog" },
      { name: "Book Demo", path: "/book-demo" },
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact-us" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", path: "/about" },
      { name: "Careers", path: "/Career-at-infotechlaunch" },
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Terms", path: "/terms-and-conditions" },
    ],
  },
];

const socialLinks = [
  { label: "LinkedIn", link: "https://www.linkedin.com/company/infotechlaunch", icon: FaLinkedinIn },
  { label: "Instagram", link: "https://www.instagram.com/theinfotechlaunch/", icon: FaInstagram },
  { label: "Facebook", link: "https://www.facebook.com/people/Infotech-Launch/61571424460079/", icon: FaFacebookF },
  { label: "YouTube", link: "https://www.youtube.com/@Infotechlaunch", icon: FaYoutube },
];

const Footer = React.memo(function Footer() {
  return (
    <footer className="footer-redesign">
      <div className="content-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/about">
              <h2 className="footer-brand-name">InfoTech Launch</h2>
            </Link>
            <p className="footer-brand-desc">
              The Real Estate AI Operating System. Built by licensed brokers.
            </p>
            <div className="footer-social">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="footer-social-icon"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="footer-heading">{section.title}</h3>
              <div className="footer-links">
                {section.links.map((link, linkIdx) => (
                  <Link key={linkIdx} to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Geography */}
        <div className="footer-geo">
          <p>
            <span className="footer-geo-label">Serving real estate professionals in:</span>{" "}
            Charlotte NC · Raleigh NC · Durham NC · Cary NC · Greensboro NC · Wilmington NC · Charleston SC · Columbia SC · Greenville SC · Expanding nationwide
          </p>
        </div>

        {/* Legal */}
        <div className="footer-legal">
          <p className="footer-legal-text">
            InfoTech Launch is a technology platform for licensed real estate professionals. Not a licensed brokerage. All MLS data displayed is sourced from participating MLS providers under applicable data licensing agreements.
          </p>
          <p className="footer-copyright">&copy; 2026 InfoTech Launch, Inc. All rights reserved.</p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy" className="footer-legal-link">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="footer-legal-link">Terms of Service</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-redesign { background: #FFFFFF; border-top: 1px solid #E5E7EB; }
        .footer-grid { display: grid; grid-template-columns: 1.5fr repeat(4, 1fr); gap: 40px; padding: 64px 0; }

        .footer-brand-name { font-size: 24px; font-weight: 800; color: #1C3D72; font-family: "Sora", system-ui, sans-serif; letter-spacing: -0.03em; margin: 0 0 12px; }
        .footer-brand-desc { color: #4B5563; font-size: 14px; line-height: 1.7; max-width: 280px; margin-bottom: 24px; }

        .footer-social { display: flex; gap: 12px; }
        .footer-social-icon { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid #E5E7EB; background: transparent; color: #9CA3AF; font-size: 14px; transition: all 0.35s cubic-bezier(0.16,1,0.3,1); text-decoration: none; }
        .footer-social-icon:hover { border-color: #F98C2C; background: #F98C2C; color: #fff; transform: translateY(-4px); }

        .footer-heading { color: #2D7FA7; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 20px; }
        .footer-links { display: flex; flex-direction: column; gap: 12px; }
        .footer-link { color: #4B5563; font-size: 14px; text-decoration: none; transition: all 0.3s cubic-bezier(0.16,1,0.3,1); }
        .footer-link:hover { color: #F83A3A; transform: translateX(4px); }

        .footer-geo { border-top: 1px solid #E5E7EB; padding: 24px 0; }
        .footer-geo p { color: #4B5563; font-size: 13px; line-height: 1.7; }
        .footer-geo-label { color: #4B5563; font-weight: 600; }

        .footer-legal { border-top: 1px solid #E5E7EB; padding: 24px 0 48px; }
        .footer-legal-text { color: #9CA3AF; font-size: 12px; line-height: 1.8; max-width: 900px; margin-bottom: 16px; }
        .footer-copyright { color: #9CA3AF; font-size: 13px; margin-bottom: 12px; }
        .footer-legal-links { display: flex; gap: 24px; }
        .footer-legal-link { color: #9CA3AF; font-size: 13px; text-decoration: none; transition: color 0.3s ease; }
        .footer-legal-link:hover { color: #2D7FA7; }

        @media (max-width: 1024px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .footer-grid { grid-template-columns: 1fr; gap: 32px; } .footer-social { justify-content: center; } .footer-brand { text-align: center; } .footer-brand-desc { margin: 0 auto 24px; } .footer-legal-links { flex-direction: column; gap: 8px; } }
      `}</style>
    </footer>
  );
});

export default Footer;
