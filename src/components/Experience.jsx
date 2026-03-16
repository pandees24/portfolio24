import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, GraduationCap } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    company: 'Litz Tech',
    position: 'Web Development Intern',
    location: 'Coimbatore, India',
    date: 'July 2025',
    description: 'Improved user engagement by 30% by building responsive web interfaces using HTML5, CSS3, and JavaScript.'
  },
  {
    company: 'ISpin (NSCET College Website)',
    position: 'Web Development Intern',
    location: 'Theni, India',
    date: 'July 2025',
    description: 'Developed and managed the NSCET College website while ensuring responsiveness and maintainability.'
  }
];

const education = [
  {
    institution: 'Nadar Saraswathi College of Engineering and Technology',
    degree: 'B.E Computer Science',
    date: 'Expected June 2027',
  },
  {
    institution: 'SKA Higher Secondary School',
    degree: 'Higher Secondary Education',
    date: 'Completed June 2023',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section relative">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <motion.div 
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
                Professional
              </span>
              <h2 className="text-4xl md:text-5xl">Experience</h2>
            </motion.div>

            <div className="flex flex-col gap-8">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={index}
                  className="glass p-8 rounded-3xl relative border-l-4 border-primary"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h3 className="text-xl font-bold">{exp.position}</h3>
                    <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {exp.date}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Briefcase size={14} />
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      {exp.location}
                    </div>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <motion.div 
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-secondary font-semibold tracking-wider uppercase text-sm mb-2 block">
                Academic
              </span>
              <h2 className="text-4xl md:text-5xl">Education</h2>
            </motion.div>

            <div className="flex flex-col gap-8">
              {education.map((edu, index) => (
                <motion.div 
                  key={index}
                  className="glass p-8 rounded-3xl relative border-l-4 border-secondary"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <div className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold">
                      {edu.date}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <GraduationCap size={16} />
                    {edu.institution}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
