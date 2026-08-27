"use client";

import { motion } from "framer-motion";
import { projectsData } from "@/data/projects";
import { GithubIcon } from "./ui/GithubIcon";

export function Projects() {
  return (
    <section id="projects" style={{ padding: "96px 0", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: "56px" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#F8FAFC", margin: 0, display: "inline-block", position: "relative" as const }}>
            FEATURED PROJECTS
            <span style={{ position: "absolute" as const, bottom: "-8px", left: 0, width: "40%", height: "3px", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: "4px" }} />
          </h2>
        </motion.div>

        {/* Project Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="projects-grid">
          <style>{`@media (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } } @media (max-width: 640px) { .projects-grid { grid-template-columns: 1fr !important; } }`}</style>

          {projectsData.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ display: "flex", flexDirection: "column", borderRadius: "20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", transition: "all 0.3s" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(59,130,246,0.3)"; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
            >
              {/* Visual */}
              <div style={{ height: "192px", position: "relative" as const, background: "linear-gradient(135deg, #0B0E14, #111827, #1E1B4B)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute" as const, inset: 0, backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <span style={{ fontSize: "18px", fontWeight: 700, background: "linear-gradient(135deg, #3B82F6, #22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", textAlign: "center", padding: "0 16px", position: "relative" as const, zIndex: 1 }}>
                  {project.title}
                </span>
              </div>

              {/* Content */}
              <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#F8FAFC", margin: "0 0 4px 0" }}>{project.title}</h3>
                <p style={{ fontSize: "13px", color: "#94A3B8", margin: "0 0 16px 0" }}>{project.vietnameseTitle}</p>
                <p style={{ fontSize: "14px", color: "#94A3B8", lineHeight: 1.7, margin: "0 0 20px 0", flexGrow: 1 }}>{project.description}</p>

                {/* Tech badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: project.github ? "20px" : "0" }}>
                  {project.technologies.map(tech => (
                    <span key={tech} style={{ fontSize: "12px", fontWeight: 500, padding: "4px 12px", borderRadius: "999px", background: "rgba(59,130,246,0.1)", color: "#3B82F6", border: "1px solid rgba(59,130,246,0.2)" }}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <div style={{ paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 500, color: "#94A3B8", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#F8FAFC")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}>
                      <GithubIcon style={{ width: "16px", height: "16px" }} /> Source Code
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
