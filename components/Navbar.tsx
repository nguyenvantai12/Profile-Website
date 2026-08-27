"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "./ui/GithubIcon";
import { profileData } from "@/data/profile";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        backgroundColor: isScrolled ? "rgba(10,15,28,0.85)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "20px", fontWeight: 700, background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            [NT]
          </span>
          <span style={{ fontSize: "16px", fontWeight: 600, color: "#F8FAFC", display: "none" }} className="sm-show">
            {profileData.name}
          </span>
          <style>{`.sm-show { @media (min-width: 640px) { display: inline !important; } }`}</style>
        </a>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="desktop-nav">
          <style>{`.desktop-nav { display: none; } @media (min-width: 768px) { .desktop-nav { display: flex !important; } .mobile-toggle { display: none !important; } }`}</style>
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={e => handleLinkClick(e, link.href)}
              style={{ color: "#94A3B8", textDecoration: "none", fontSize: "14px", fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#F8FAFC")}
              onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}
            >
              {link.name}
            </a>
          ))}
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#94A3B8", padding: "8px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#F8FAFC"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#94A3B8"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
            aria-label="GitHub"
          >
            <GithubIcon style={{ width: "20px", height: "20px" }} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="mobile-toggle"
          style={{ color: "#94A3B8", background: "none", border: "none", cursor: "pointer", padding: "8px" }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div style={{ background: "rgba(10,15,28,0.98)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px 24px" }}>
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={e => handleLinkClick(e, link.href)}
              style={{ display: "block", color: "#94A3B8", textDecoration: "none", fontSize: "16px", fontWeight: 500, padding: "12px 0" }}
            >
              {link.name}
            </a>
          ))}
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94A3B8", textDecoration: "none", fontSize: "16px", padding: "12px 0" }}
          >
            <GithubIcon style={{ width: "20px", height: "20px" }} />
            GitHub
          </a>
        </div>
      )}
    </nav>
  );
}
