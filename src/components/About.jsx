import { motion } from 'framer-motion';
import { User, Code, Database, Brain, Rocket, GraduationCap, Globe } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section bg-primary/5">
      <div className="container">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
            Background
          </span>
          <h2 className="text-4xl md:text-5xl">About Me</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg-grid-cols-2 gap-16 items-start">
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-text-muted leading-relaxed">
              I am a <strong className="text-text-main">Computer Science and Engineering student (3rd Year)</strong> at Nadar Saraswathi College of Engineering and Technology, with a deep interest in full-stack development and machine learning.
            </p>
            <p className="text-lg text-text-muted leading-relaxed">
              Experienced in building scalable web applications with <strong className="text-text-main">React.js and Flask</strong>, I specialize in creating RESTful APIs and seamless database integrations. My core passion lies in bridging the gap between sophisticated ML models and real-world web experiences.
            </p>

            <div className="mt-4 grid grid-cols-1 sm-grid-cols-2 gap-4">
              <div className="glass p-4 rounded-2xl flex items-center gap-4">
                <GraduationCap className="text-primary" size={24} />
                <div>
                  <h4 className="text-sm text-text-muted">Education</h4>
                  <p className="font-medium">B.E. CSE (2027)</p>
                </div>
              </div>
              <div className="glass p-4 rounded-2xl flex items-center gap-4">
                <Rocket className="text-secondary" size={24} />
                <div>
                  <h4 className="text-sm text-text-muted">Focus</h4>
                  <p className="font-medium">Web & ML Integration</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md-grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass p-8 rounded-3xl flex flex-col gap-4 hover-target transition-all hover:scale-[1.02]">
              <Code className="text-primary" size={32} />
              <h3 className="text-xl font-bold">Frontend</h3>
              <p className="text-text-muted text-sm leading-relaxed">Crafting interactive and responsive UIs with React and modern CSS.</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col gap-4 hover-target transition-all hover:scale-[1.02]">
              <Database className="text-secondary" size={32} />
              <h3 className="text-xl font-bold">Backend</h3>
              <p className="text-text-muted text-sm leading-relaxed">Building secure and scalable APIs with Node.js and Express.</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col gap-4 hover-target transition-all hover:scale-[1.02]">
              <Globe className="text-accent" size={32} />
              <h3 className="text-xl font-bold">Full Stack</h3>
              <p className="text-text-muted text-sm leading-relaxed">Connecting the dots to deliver complete, end-to-end solutions.</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col gap-4 hover-target transition-all hover:scale-[1.02]">
              <User className="text-primary" size={32} />
              <h3 className="text-xl font-bold">Problem Solver</h3>
              <p className="text-text-muted text-sm leading-relaxed">Tackling algorithmic challenges to optimize performance.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
