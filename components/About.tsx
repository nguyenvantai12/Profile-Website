"use client";

import { motion } from "framer-motion";
import { User, Calendar, GraduationCap, MapPin, Mail, BookOpen } from "lucide-react";
import { profileData } from "@/data/profile";

const sectionStyle = { padding: "96px 0", position: "relative" as const };
const containerStyle = { maxWidth: "1280px", margin: "0 auto", padding: "0 24px" };

export function About() {
  const quickInfo = [
    { label: "FULL NAME", value: profileData.name, Icon: User },
    { label: "BIRTH YEAR", value: String(profileData.birthYear), Icon: Calendar },
    { label: "UNIVERSITY", value: profileData.university, Icon: GraduationCap },
    { label: "MAJOR", value: profileData.major, Icon: BookOpen },
    { label: "STUDY PERIOD", value: `${profileData.startYear} — ${profileData.graduationYear}`, Icon: Calendar },
    { label: "EMAIL", value: profileData.email, Icon: Mail },
    { label: "LOCATION", value: "Vietnam", Icon: MapPin },
  ];

  return (
    <section id="about" style={sectionStyle}>
      <div style={containerStyle}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "56px" }}
        >
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#F8FAFC", margin: 0, display: "inline-block", position: "relative" as const }}>
            ABOUT ME
            <span style={{ position: "absolute" as const, bottom: "-8px", left: 0, width: "40%", height: "3px", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: "4px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: "64px", alignItems: "start" }} className="about-grid">
          <style>{`@media (max-width: 1024px) { .about-grid { grid-template-columns: 1fr !important; } }`}</style>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {[
              `Xin chào, mình là ${profileData.name}, sinh viên ngành ${profileData.major} tại ${profileData.university}.`,
              "Mình yêu thích lập trình, phát triển phần mềm và đặc biệt quan tâm đến Machine Learning, Deep Learning, LLM và AI Agent.",
              "Mục tiêu của mình là xây dựng nền tảng Software Engineering vững chắc và từng bước phát triển chuyên sâu trong lĩnh vực AI."
            ].map((text, i) => (
              <p key={i} style={{ fontSize: "17px", color: "#94A3B8", lineHeight: 1.8, margin: 0 }}>{text}</p>
            ))}
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
          >
            {quickInfo.map(({ label, value, Icon }) => (
              <div
                key={label}
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "20px", display: "flex", alignItems: "flex-start", gap: "16px", transition: "border-color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
              >
                <div style={{ padding: "10px", background: "rgba(59,130,246,0.1)", borderRadius: "10px", color: "#3B82F6", flexShrink: 0 }}>
                  <Icon size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", margin: "0 0 4px 0" }}>{label}</p>
                  <p style={{ fontSize: "14px", fontWeight: 500, color: "#F8FAFC", margin: 0, wordBreak: "break-word" }}>{value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
