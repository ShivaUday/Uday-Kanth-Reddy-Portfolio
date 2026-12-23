import React from "react";
import { motion } from "framer-motion";

const groups = [
  {
    title: "Programming Languages",
    skills: [
      ["Python", "python"],
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["C", "c"],
      ["C++", "cplusplus"]
    ]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      ["Scikit-learn", "scikitlearn"],
      ["Pandas", "pandas"],
      ["NumPy", "numpy"],
      ["TensorFlow", "tensorflow"],
      ["Computer Vision", "opencv"]
    ]
  },
  {
    title: "Development",
    skills: [
      ["React", "react"],
      ["Flask", "flask"],
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["REST APIs", "fastapi"]
    ]
  },
  {
    title: "Tools & Databases",
    skills: [
      ["Git", "git"],
      ["GitHub", "github"],
      ["MySQL", "mysql"],
      ["Azure", "azure"],
      ["Google Colab", "googlecolab"]
    ]
  }
];

function SkillItem({ name, slug }) {
  const [failed, setFailed] = React.useState(false);

  return (
    <div className="uday-skill-item">
      <div className="uday-skill-logo">
        {!failed ? (
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
            alt={`${name} logo`}
            onError={() => setFailed(true)}
          />
        ) : (
          <span>{name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <span className="uday-skill-name">{name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="uday-skills-section" id="skills">
      <div className="uday-section-heading">
        <span className="uday-eyebrow">WHAT I WORK WITH</span>
        <h2>Technical <span>Skills</span></h2>
        <p>Technologies and tools I use to build practical solutions.</p>
      </div>

      <div className="uday-skills-groups">
        {groups.map((group, index) => (
          <motion.div
            className="uday-skill-group"
            key={group.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <h3>{group.title}</h3>
            <div className="uday-skill-grid">
              {group.skills.map(([name, slug]) => (
                <SkillItem key={name} name={name} slug={slug} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


