"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./GithubIcon";
import { cn } from "./Button";

interface ProjectCardProps {
  title: string;
  vietnameseTitle: string;
  description: string;
  technologies: string[];
  github: string | null;
  image: string | null;
  delay?: number;
}

export function ProjectCard({ title, vietnameseTitle, description, technologies, github, image, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative flex flex-col rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1"
    >
      <div className="relative h-48 w-full bg-gradient-to-br from-white/5 to-white/10 overflow-hidden flex items-center justify-center border-b border-white/5">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B0E14] via-[#111827] to-[#1E1B4B] flex flex-col items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent relative z-10 text-center px-4">
              {title}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
        <h4 className="text-sm text-gray mb-4">{vietnameseTitle}</h4>
        
        <p className="text-sm text-gray mb-6 flex-grow leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {tech}
            </span>
          ))}
        </div>
        
        {github && (
          <div className="pt-4 border-t border-white/5 mt-auto">
            <a 
              href={github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-gray hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4 mr-2" />
              Source Code
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}
