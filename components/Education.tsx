"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationData } from "@/data/education";

export function Education() {
  return (
    <section id="education" style={{ padding: "96px 0", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "56px" }}
        >
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#F8FAFC", margin: 0, display: "inline-block", position: "relative" as const }}>
            EDUCATION
            <span style={{ position: "absolute" as const, bottom: "-8px", left: 0, width: "40%", height: "3px", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: "4px" }} />
          </h2>
        </motion.div>

        {educationData.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ position: "relative" as const, paddingLeft: "48px", borderLeft: "2px solid rgba(255,255,255,0.1)", maxWidth: "800px" }}
          >
            {/* Icon dot */}
            <div style={{ position: "absolute" as const, left: "-21px", top: 0, padding: "8px", background: "#0A0F1C", border: "2px solid rgba(59,130,246,0.5)", borderRadius: "50%", color: "#3B82F6" }}>
              <GraduationCap size={20} />
            </div>

            <div
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "36px", transition: "border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "clamp(18px, 2.5vw, 22px)", fontWeight: 700, color: "#F8FAFC", margin: "0 0 8px 0" }}>{edu.institution}</h3>
                  <p style={{ fontSize: "18px", fontWeight: 600, color: "#3B82F6", margin: 0 }}>{edu.major}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                  <span style={{ padding: "4px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", fontSize: "13px", color: "#94A3B8", whiteSpace: "nowrap" as const }}>
                    {edu.period}
                  </span>
                  <span style={{ fontSize: "13px", color: "#94A3B8" }}>Expected Graduation: {edu.expectedGraduation}</span>
                </div>
              </div>
              <p style={{ fontSize: "16px", color: "#94A3B8", lineHeight: 1.75, margin: 0 }}>{edu.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
