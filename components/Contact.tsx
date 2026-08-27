"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon } from "./ui/GithubIcon";
import { profileData } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: "56px" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#F8FAFC", margin: 0, display: "inline-block", position: "relative" as const }}>
            LET&apos;S CONNECT
            <span style={{ position: "absolute" as const, bottom: "-8px", left: "30%", width: "40%", height: "3px", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: "4px" }} />
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ position: "relative" as const, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "28px", padding: "64px 48px", overflow: "hidden" }}
        >
          {/* Glow */}
          <div style={{ position: "absolute" as const, top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "300px", height: "300px", background: "rgba(59,130,246,0.15)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />

          <div style={{ position: "relative" as const, zIndex: 1 }}>
            <h3 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700, color: "#F8FAFC", margin: "0 0 16px 0" }}>
              Feel free to connect with me.
            </h3>
            <p style={{ fontSize: "17px", color: "#94A3B8", margin: "0 0 40px 0", maxWidth: "480px", marginLeft: "auto", marginRight: "auto", lineHeight: 1.7 }}>
              Whether you have a question, a project idea, or just want to say hi, I&apos;ll try my best to get back to you!
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
              <a
                href={`mailto:${profileData.email}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 32px", borderRadius: "999px", background: "#3B82F6", color: "#fff", fontWeight: 600, fontSize: "15px", textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; e.currentTarget.style.boxShadow = "0 0 20px rgba(59,130,246,0.5)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#3B82F6"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <Mail size={18} /> Email Me
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 32px", borderRadius: "999px", background: "transparent", color: "#F8FAFC", fontWeight: 600, fontSize: "15px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)"; e.currentTarget.style.background = "rgba(59,130,246,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.background = "transparent"; }}
              >
                <GithubIcon style={{ width: "18px", height: "18px" }} /> GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
