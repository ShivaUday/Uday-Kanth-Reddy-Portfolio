import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  ArrowUpRight
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">05 / GET IN TOUCH</span>
          <h2>Let's build something <span>meaningful.</span></h2>
          <p>
            Open to connecting about AI, software development,
            projects and early-career opportunities.
          </p>
        </motion.div>

        <div className="contact-grid">

          <div className="contact-info">
            <h3>Let's start a conversation.</h3>
            <p>
              Feel free to reach out through email, WhatsApp
              or connect with me professionally.
            </p>

            <a
              className="contact-detail"
              href="mailto:reddyudaykanth72@gmail.com"
            >
              <span className="contact-detail-icon"><Mail /></span>
              <span>
                <small>EMAIL ME</small>
                <strong>reddyudaykanth72@gmail.com</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>

            <a
              className="contact-detail"
              href="tel:+919346216156"
            >
              <span className="contact-detail-icon"><Phone /></span>
              <span>
                <small>CALL ME</small>
                <strong>+91 93462 16156</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin /></span>
              <span>
                <small>LOCATION</small>
                <strong>Bengaluru, India</strong>
              </span>
            </div>

            <div className="contact-socials">
              <span>FIND ME ON</span>

              <a
                href="https://github.com/ShivaUday"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>

              <a
                href="https://www.linkedin.com/in/uday-kanth-reddy-044675393/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </div>

          <div className="contact-cta">
            <span className="section-eyebrow">OPEN TO OPPORTUNITIES</span>
            <h3>Have a project or opportunity in mind?</h3>
            <p>
              I'd be glad to connect, learn more and explore
              how I can contribute.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}




