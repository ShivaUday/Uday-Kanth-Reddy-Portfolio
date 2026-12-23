import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Experience from './components/sections/Experience.jsx';
import Contact from './components/sections/Contact.jsx';
import './App.css';
import './theme.css';
const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: 'easeOut' } } };
export default function App() {
  const links = ['Home','About','Skills','Projects','Education','Contact'];
  return <main>
    <div className="background-glow glow-one"/><div className="background-glow glow-two"/>
    <motion.nav className="navbar" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
      <a href="#home" className="logo">Mooraka Uday Kanth Reddy<span>.</span></a>
      <div className="nav-links">{links.map(x=><a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}</div>
      <a href="#contact" className="nav-contact">Let's Talk <ArrowUpRight size={16}/></a>
    </motion.nav>
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.div className="availability" variants={fadeUp} initial="hidden" animate="visible"><span className="status-dot"/> B.Tech CSE · Artificial Intelligence & Machine Learning</motion.div>
        <motion.p className="hero-intro" variants={fadeUp} initial="hidden" animate="visible" transition={{delay:.1}}>HELLO, I'M</motion.p>
        <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{delay:.2}}>Mooraka Uday<br/><span>Kanth Reddy.</span></motion.h1>
        <motion.h2 variants={fadeUp} initial="hidden" animate="visible" transition={{delay:.3}}>Building intelligent ideas into <span className="highlight">real-world solutions.</span></motion.h2>
        <motion.p className="hero-description" variants={fadeUp} initial="hidden" animate="visible" transition={{delay:.4}}>A Computer Science student focused on AI and Machine Learning, with hands-on experience building Python applications, ML workflows and practical software solutions.</motion.p>
        <motion.div className="hero-buttons" variants={fadeUp} initial="hidden" animate="visible" transition={{delay:.5}}>
          <a href="#projects" className="primary-button">Explore My Work <ArrowUpRight size={18}/></a>
          <a href="/resume/Uday_Kanth_Reddy_Resume.pdf" download className="secondary-button">Download Resume <Download size={17}/></a>
        </motion.div>
        <motion.div className="social-links" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}><span>CONNECT WITH ME</span><a href="https://github.com/ShivaUday" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={21}/></a><a href="https://www.linkedin.com/in/uday-kanth-reddy-044675393/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={21}/></a><a href="mailto:reddyudaykanth72@gmail.com" aria-label="Email"><Mail size={21}/></a></motion.div>
      </div>
      <motion.div className="hero-visual" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        
        <motion.div className="profile-card" animate={{y:[0,-8,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}>
          <div className="profile-avatar"><img src="/images/uday-professional.png" alt="Mooraka Uday Kanth Reddy"/></div>
          <div className="profile-card-text"><span>CURIOUS MIND · ENGINEERING</span><h3>Learning by building.</h3><p>Focused on practical AI.</p></div>
          <div className="profile-card-bottom"><span>AI / ML</span><span>PYTHON</span><span>SOFTWARE</span></div>
        </motion.div>
        
      </motion.div>
      <motion.a href="#about" className="scroll-indicator" animate={{y:[0,7,0]}} transition={{duration:1.8,repeat:Infinity}}><ArrowDown size={18}/> SCROLL TO EXPLORE</motion.a>
    </section>
    <About/><Skills/><Projects/><Experience/><Contact/>
    <footer className="site-footer">© {new Date().getFullYear()} Mooraka Uday Kanth Reddy. Built with curiosity and code.</footer>
  </main>;
}

















