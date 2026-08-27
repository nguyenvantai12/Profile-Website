"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon } from "./ui/GithubIcon";
import { profileData } from "@/data/profile";

export function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "72px", overflow: "hidden" }}>
      {/* Background glow blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "15%", width: "500px", height: "500px", background: "rgba(59,130,246,0.15)", borderRadius: "50%", filter: "blur(120px)" }} />
        <div style={{ position: "absolute", top: "30%", right: "15%", width: "400px", height: "400px", background: "rgba(139,92,246,0.15)", borderRadius: "50%", filter: "blur(100px)" }} />
        {/* Grid */}
        <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px", width: "100%", position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }} className="hero-grid">
        <style>{`
          @media (max-width: 1024px) {
            .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
            .hero-buttons { justify-content: center !important; }
            .hero-avatar { order: -1; }
            .hero-avatar-wrapper { margin: 0 auto !important; }
          }
        `}</style>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <div>
            <p style={{ fontSize: "20px", color: "#22D3EE", fontWeight: 500, marginBottom: "8px" }}>Hello, I&apos;m</p>
            <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, color: "#F8FAFC", lineHeight: 1.1, margin: 0 }}>
              {profileData.name}
            </h1>
          </div>

          <div>
            <h2 style={{ fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 600, background: "linear-gradient(135deg, #3B82F6, #8B5CF6, #22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", margin: "0 0 8px 0" }}>
              {profileData.role}
            </h2>
            <p style={{ fontSize: "18px", color: "#94A3B8", margin: 0 }}>
              {profileData.shortDescription}
            </p>
          </div>

          <p style={{ fontSize: "16px", color: "#94A3B8", lineHeight: 1.75, maxWidth: "520px", margin: 0 }}>
            {profileData.description}
          </p>

          <div className="hero-buttons" style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", borderRadius: "999px", background: "#3B82F6", color: "#fff", fontWeight: 600, fontSize: "15px", textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; e.currentTarget.style.boxShadow = "0 0 20px rgba(59,130,246,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#3B82F6"; e.currentTarget.style.boxShadow = "none"; }}
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", borderRadius: "999px", background: "transparent", color: "#F8FAFC", fontWeight: 600, fontSize: "15px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)"; e.currentTarget.style.background = "rgba(59,130,246,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.background = "transparent"; }}
            >
              <Mail size={16} /> Contact Me
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.05)", color: "#94A3B8", textDecoration: "none", border: "1px solid rgba(255,255,255,0.1)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "#F8FAFC"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#94A3B8"; }}
            >
              <GithubIcon style={{ width: "20px", height: "20px" }} />
            </a>
          </div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          className="hero-avatar"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ display: "flex", justifyContent: "flex-end" }}
        >
          <div className="hero-avatar-wrapper" style={{ position: "relative", width: "320px", height: "320px" }}>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "linear-gradient(135deg, #3B82F6, #8B5CF6, #22D3EE)", padding: "3px" }}
            >
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0D1321", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "80px", fontWeight: 800, background: "linear-gradient(135deg, #F8FAFC, #94A3B8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  NT
                </span>
              </div>
            </motion.div>
            <div style={{ position: "absolute", inset: "-16px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />
            <div style={{ position: "absolute", inset: "-32px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
