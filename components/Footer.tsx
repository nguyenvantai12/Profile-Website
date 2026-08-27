"use client";

import { profileData } from "@/data/profile";
import { Mail } from "lucide-react";
import { GithubIcon } from "./ui/GithubIcon";

export function Footer() {
  return (
    <footer style={{ padding: "40px 0", borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0A0F1C" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#F8FAFC", margin: "0 0 4px 0" }}>{profileData.name}</h2>
          <p style={{ fontSize: "14px", color: "#94A3B8", margin: "0 0 4px 0" }}>{profileData.role}</p>
          <p style={{ fontSize: "13px", color: "rgba(148,163,184,0.6)", margin: 0 }}>AI & Machine Learning Enthusiast</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "16px" }}>
          <div style={{ display: "flex", gap: "16px" }}>
            {[
              { href: profileData.github, label: "GitHub", Icon: () => <GithubIcon style={{ width: "20px", height: "20px" }} /> },
              { href: `mailto:${profileData.email}`, label: "Email", Icon: () => <Mail size={20} /> },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                style={{ color: "#94A3B8", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#F8FAFC")}
                onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}
              >
                <Icon />
              </a>
            ))}
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: "13px", color: "rgba(148,163,184,0.5)", margin: "0 0 2px 0" }}>© 2026 {profileData.name}</p>
            <p style={{ fontSize: "12px", color: "rgba(148,163,184,0.4)", margin: 0 }}>Built with Next.js + TypeScript</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
