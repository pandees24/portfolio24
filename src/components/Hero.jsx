import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Animated Background Glows */}
      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>
      
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="greeting-text">
            Available for internships
          </span>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Pandeeswaran</span>
          </h1>
        </motion.div>

        <motion.h2 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Full-Stack Developer & ML Enthusiast
        </motion.h2>

        <motion.p 
          className="tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I build scalable and modern web applications using React, Node.js, and MySQL. 
          Bringing futuristic ideas to life with clean code and elegant design.
        </motion.p>

        <motion.div 
          className="cta-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a href="#projects" className="btn btn-primary hover-target">
            View Projects
            <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn btn-secondary hover-target">
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <div className="mouse">
          <motion.div 
            className="wheel"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
