import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LifeBuoy, ChevronDown, Menu, X } from "lucide-react";

import Logo from "../../assets/Images/logo3.png";
import "../header/Header.css";

const products = [
  { name: "AutoSocial™", desc: "Listings post themselves", path: "/autosocial", color: "#1D9E75" },
  { name: "AutoVoice™", desc: "Leads called in 60 seconds", path: "/autovoice", color: "#378ADD" },
  { name: "AutoIntel™", desc: "Buyer intelligence engine", path: "/autointel", color: "#EF9F27" },
  { name: "LeadFinder™", desc: "FSBO leads at 6am daily", path: "/lead-finder", color: "#9B5DE5" },
  { name: "AutoBlog™", desc: "Hyperlocal authority content", path: "/autoblog", color: "#FF6B6B" },
];

const solutions = [
  { name: "For Agents & Brokers", desc: "Solo agents and team leads", path: "/the-problem" },
  { name: "For Brokerage Firms", desc: "2–500 agent firms", path: "/full-loop" },
  { name: "Enterprise & Developers", desc: "Builders, developers, large firms", path: "/contact-us" },
  { name: "Property Management", desc: "PM companies and landlords", path: "/contact-us" },
];

const navLinks = [
  { name: "Pricing", path: "/pricing" },
  { name: "MLS Markets", path: "/mls-markets" },
  { name: "Resources", path: "/resources" },
  { name: "About Us", path: "/about" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenu(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const openHelpAgent = () => {
    if (window.__ITL_AGENT?.setIsOpened) {
      window.__ITL_AGENT.setIsOpened(true);
    } else {
      window.location.href = "/help";
    }
  };

  return (
    <>
      <header
        className={`header-redesign ${scrolled ? "header-scrolled" : ""}`}
      >
        <div className="header-inner">
          {/* LOGO */}
          <Link to="/" className="header-logo" aria-label="Home">
            <img
              src={Logo}
              alt="InfoTech Launch"
              className="header-logo-img"
            />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="header-nav">
            {/* Products Dropdown */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-dropdown-trigger">
                Products
                <ChevronDown size={14} className={`dropdown-chevron ${activeDropdown === "products" ? "open" : ""}`} />
              </button>
              <div className={`dropdown-panel ${activeDropdown === "products" ? "visible" : ""}`}>
                {products.map((p) => (
                  <Link key={p.name} to={p.path} className="dropdown-item">
                    <span className="dropdown-dot" style={{ background: p.color }} />
                    <div>
                      <div className="dropdown-item-title">{p.name}</div>
                      <div className="dropdown-item-desc">{p.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Solutions Dropdown */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setActiveDropdown("solutions")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-dropdown-trigger">
                Solutions
                <ChevronDown size={14} className={`dropdown-chevron ${activeDropdown === "solutions" ? "open" : ""}`} />
              </button>
              <div className={`dropdown-panel ${activeDropdown === "solutions" ? "visible" : ""}`}>
                {solutions.map((s) => (
                  <Link key={s.name} to={s.path} className="dropdown-item">
                    <div>
                      <div className="dropdown-item-title">{s.name}</div>
                      <div className="dropdown-item-desc">{s.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Nav Links */}
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="nav-link-item">
                {link.name}
              </Link>
            ))}

            {/* Help & Support */}
            <button onClick={openHelpAgent} className="header-help-btn">
              <LifeBuoy size={14} />
              Help & Support
            </button>
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            className="header-mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenu(false)}>
          <div className="mobile-menu-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-section">
              <div className="mobile-menu-label">Products</div>
              {products.map((p) => (
                <Link key={p.name} to={p.path} className="mobile-menu-link" onClick={() => setMobileMenu(false)}>
                  {p.name}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-divider" />
            <div className="mobile-menu-section">
              <div className="mobile-menu-label">Solutions</div>
              {solutions.map((s) => (
                <Link key={s.name} to={s.path} className="mobile-menu-link" onClick={() => setMobileMenu(false)}>
                  {s.name}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-divider" />
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="mobile-menu-link" onClick={() => setMobileMenu(false)}>
                {link.name}
              </Link>
            ))}
            <div className="mobile-menu-divider" />
            <button onClick={() => { openHelpAgent(); setMobileMenu(false); }} className="mobile-menu-cta">
              <LifeBuoy size={16} />
              Help & Support
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default React.memo(Header);