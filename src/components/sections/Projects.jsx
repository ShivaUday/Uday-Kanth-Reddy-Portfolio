import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink, Github, X, ShoppingBag, Sprout,
  BrainCircuit, Newspaper, Droplets, Bot, Lightbulb
} from "lucide-react";

const projects = [
  {
    title: "Glow & Grace",
    category: "Frontend Development",
    description: "A fashion and lifestyle website built with a responsive interface and modern frontend design.",
    tech: ["React", "JavaScript", "CSS"],
    icon: ShoppingBag,
    liveUrl: "https://glow-and-grace-95fk.netlify.app/",
    visual: "fashion"
  },
  {
    title: "Crop AI Portal",
    category: "AI / Machine Learning",
    description: "An AI-focused crop portal using Python, Flask, React and machine learning tools.",
    tech: ["Python", "Flask", "React", "TypeScript", "Scikit-learn"],
    icon: Sprout,
    visual: "crop"
  },
  {
    title: "MedExplain-AI",
    category: "AI Concept & Documentation",
    description: "An AI healthcare explanation project documented in its GitHub repository.",
    tech: ["AI", "Python", "Machine Learning"],
    icon: BrainCircuit,
    githubUrl: "https://github.com/ShivaUday/MedExplain-AI",
    visual: "medical"
  },
  {
    title: "Fake News Detection",
    category: "Machine Learning",
    description: "A machine learning project using the Naive Bayes algorithm for fake news classification.",
    tech: ["Python", "Naive Bayes", "Machine Learning"],
    icon: Newspaper,
    visual: "news"
  },
  {
    title: "Automatic Plant Watering System",
    category: "IoT / Embedded Systems",
    description: "An automated watering system using an ESP32, soil moisture sensor and water pump.",
    tech: ["ESP32", "Sensors", "Embedded Systems"],
    icon: Droplets,
    visual: "iot"
  },
  {
    title: "Fire-Fighting Robot",
    category: "Robotics",
    description: "A robotics project using Arduino and sensors for fire detection and response.",
    tech: ["Arduino", "Sensors", "Robotics"],
    icon: Bot,
    visual: "robot"
  },
  {
    title: "NeuroFusion AI",
    category: "Planned AI Concept",
    description: "A planned concept exploring AI applications in neuroscience. This is a concept, not a completed implementation.",
    tech: ["AI", "Neuroscience", "Research"],
    icon: Lightbulb,
    visual: "neuro"
  }
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section className="uday-projects-section" id="projects">
      <div className="uday-section-heading">
        <span className="uday-eyebrow">SELECTED WORK</span>
        <h2>My <span>Projects</span></h2>
        <p>A selection of projects, experiments and concepts.</p>
      </div>

      <div className="uday-project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.button
              type="button"
              className="uday-project-card"
              key={project.title}
              onClick={() => setActive(project)}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className={`uday-project-visual ${project.visual}`}>
                <Icon size={54} strokeWidth={1.35} />
                <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="uday-project-info">
                <span className="uday-project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="uday-project-tags">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <span className="uday-project-view">
                  View details <ExternalLink size={15} />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="uday-project-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="uday-project-modal"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="uday-modal-close"
                onClick={() => setActive(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <span className="uday-project-category">{active.category}</span>
              <h3>{active.title}</h3>
              <p>{active.description}</p>

              <h4>Technologies</h4>
              <div className="uday-project-tags">
                {active.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>

              <div className="uday-modal-links">
                {active.liveUrl && (
                  <a href={active.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={17} /> Live Website
                  </a>
                )}
                {active.githubUrl && (
                  <a href={active.githubUrl} target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub Repository
                  </a>
                )}
                {!active.liveUrl && !active.githubUrl && (
                  <a href="https://github.com/ShivaUday" target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub Profile
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



