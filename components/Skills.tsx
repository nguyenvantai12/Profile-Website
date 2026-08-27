"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/data/skills";

const badge = (name: string, delay: number) => (
  <motion.div
    key={name}
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay }}
    whileHover={{ scale: 1.05, y: -2 }}
    style={{ display: "inline-flex", alignItems: "center", padding: "8px 18px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F8FAFC", fontSize: "14px", cursor: "default", transition: "all 0.2s" }}
    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.5)"; (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.1)"; }}
    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
  >
    {name}
  </motion.div>
);

export function Skills() {
  const groups = [
    { title: "Core Development", items: skillsData.core, startDelay: 0 },
    { title: "AI & Machine Learning", items: skillsData.ai, startDelay: 0.1 },
    { title: "LLM & AI Engineering", items: skillsData.llm, startDelay: 0.2 },
  ];

  return (
    <section id="skills" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: "56px" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#F8FAFC", margin: 0, display: "inline-block", position: "relative" as const }}>
            SKILLS
            <span style={{ position: "absolute" as const, bottom: "-8px", left: 0, width: "40%", height: "3px", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: "4px" }} />
          </h2>
        </motion.div>

        {/* Skill Groups */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px" }} className="skills-grid">
          <style>{`@media (max-width: 900px) { .skills-grid { grid-template-columns: 1fr !important; } }`}</style>
          {groups.map(({ title, items, startDelay }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: startDelay }}
            >
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#F8FAFC", margin: "0 0 24px 0", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{title}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {items.map((s, i) => badge(s.name, startDelay + i * 0.05))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Exploring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ marginTop: "56px", padding: "32px 36px", borderRadius: "20px", background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center" }}
        >
          <div style={{ minWidth: "200px" }}>
            <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "#3B82F6", margin: "0 0 8px 0", textTransform: "uppercase" as const }}>Currently Exploring</p>
            <p style={{ fontSize: "14px", color: "#94A3B8", margin: 0, lineHeight: 1.6 }}>{skillsData.exploringDescription}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {skillsData.currentlyExploring.map(s => (
              <span key={s} style={{ padding: "6px 14px", borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", fontSize: "13px", color: "#F8FAFC" }}>{s}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
