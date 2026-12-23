import React from "react";
import { motion } from "framer-motion";
import {
  Github, Mail, MapPin, GraduationCap,
  Cpu, Code2, Lightbulb, ArrowUpRight
} from "lucide-react";
import "./AboutDesign.css";

const interests = [
  {
    icon: Cpu,
    number: "01",
    title: "Artificial Intelligence",
    description: "Exploring machine learning, computer vision and intelligent systems."
  },
  {
    icon: Code2,
    number: "02",
    title: "Software Development",
    description: "Building useful applications and practical software solutions."
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Problem Solving",
    description: "Turning ideas into solutions through experimentation and learning."
  }
];

export default function About() {
  return (
    <section className="uday-about-design" id="about">
      <div className="uday-about-inner">

        <div className="uday-about-hero">

          <motion.div
            className="uday-about-copy"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="uday-about-pill">
              <span>✧</span> GET TO KNOW ME
            </div>

            <span className="uday-about-eyebrow">01 / ABOUT ME</span>

            <h1>
              More than just
              <br />
              <span>code & ideas.</span>
            </h1>

            <h2>Hello! I'm Mooraka Uday Kanth Reddy.</h2>

            <p className="uday-about-lead">
              A B.Tech Computer Science student specializing in Artificial
              Intelligence and Machine Learning at Alliance University, Bengaluru.
            </p>

            <p className="uday-about-description">
              I enjoy exploring Artificial Intelligence, Computer Vision and Software
              Development to build practical solutions. I believe in learning by building,
              experimenting and continuously improving my technical skills.
            </p>

            <div className="uday-about-meta">
              <div>
                <GraduationCap />
                <span>B.Tech CSE (AI & ML)</span>
              </div>
              <i />
              <div>
                <MapPin />
                <span>Bengaluru, India</span>
              </div>
            </div>

            <div className="uday-about-actions">
              <a
                className="uday-about-github"
                href="https://github.com/ShivaUday"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
                Explore my GitHub
                <ArrowUpRight />
              </a>

              <a
                className="uday-about-contact"
                href="mailto:reddyudaykanth72@gmail.com"
              >
                <Mail />
                Get in Touch
              </a>
            </div>
          </motion.div>

          <motion.div
            className="uday-about-visual"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              className="uday-about-scene"
              src="/images/about-scene.png"
              alt="Anime character looking towards a warm sunset"
            />

            <div className="uday-about-ai">
              <Cpu />
              <span>AI & ML</span>
            </div>

            <div className="uday-about-caption">
              <span>CURIOUS MIND · CONSTANT GROWTH</span>
              <h3>Learning by building.</h3>
              <p>Focused on AI, technology and meaningful ideas.</p>
            </div>
          </motion.div>

        </div>

        <div className="uday-about-interests">

          <div className="uday-about-interest-intro">
            <span>WHAT DRIVES ME</span>
            <h2>
              Areas I love <strong>exploring.</strong>
            </h2>
            <p>My curiosity motivates me to learn, experiment and create.</p>
          </div>

          {interests.map(({ icon: Icon, number, title, description }, index) => (
            <motion.article
              className="uday-about-interest-card"
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <div className="uday-about-interest-top">
                <div className="uday-about-interest-icon">
                  <Icon />
                </div>
                <span>{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
