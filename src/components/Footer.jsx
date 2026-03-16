import { Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="footer border-t">
      <div className="container">
        <div className="flex flex-col md-flex-row items-center justify-between gap-8 py-12">
          <div className="logo-text">
            CP<span className="text-primary">.</span>
          </div>
          
          <p className="text-text-muted text-sm text-center md-text-left">
            &copy; {year} C Pandeeswaran. Built with precision and passion.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="https://github.com/pandees24" target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:pandeeswaranofficial333@gmail.com" className="text-text-muted hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
