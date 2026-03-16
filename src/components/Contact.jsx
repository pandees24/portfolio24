import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! This is a demo form. In a real application, this would send an email.');
    e.target.reset();
  };

  return (
    <section id="contact" className="section relative">
      <div className="container">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl">Contact Me</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold">Let's work together</h3>
            <p className="text-text-muted leading-relaxed">
              I'm currently looking for new opportunities, specifically focusing on full-stack development internships and roles. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-text-muted font-semibold uppercase tracking-wider">Email</h4>
                  <a href="mailto:pandeeswaranofficial333@gmail.com" className="hover:text-primary transition-colors">pandeeswaranofficial333@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-text-muted font-semibold uppercase tracking-wider">Location</h4>
                  <span>Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-sm text-text-muted font-semibold uppercase tracking-wider">Social Profiles</h4>
              <div className="flex gap-4">
                <a href="https://github.com/pandees24" target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-primary/50 transition-all" aria-label="GitHub">
                  <Github size={20} />
                </a>
                <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-secondary/50 transition-all" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="glass p-8 rounded-3xl border border-white/10"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-text-muted">Your Name</label>
                <input type="text" id="name" required placeholder="John Doe" className="bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-text-muted">Your Email</label>
                <input type="email" id="email" required placeholder="john@example.com" className="bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-semibold text-text-muted">Message</label>
                <textarea id="message" required rows="5" placeholder="How can I help you?" className="bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="glass py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
