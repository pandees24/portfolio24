import { motion } from 'framer-motion';
import { Code2, Server, BrainCircuit, Database, Wrench } from 'lucide-react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code2 size={24} />,
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Framer Motion']
  },
  {
    title: 'Backend Systems',
    icon: <Server size={24} />,
    skills: ['Flask', 'Python', 'RESTful APIs', 'Node.js']
  },
  {
    title: 'Machine Learning',
    icon: <BrainCircuit size={24} />,
    skills: ['Scikit-Learn', 'Pandas & NumPy', 'Neural Networks', 'Model Integration']
  },
  {
    title: 'Databases',
    icon: <Database size={24} />,
    skills: ['SQLAlchemy', 'MySQL', 'MongoDB', 'PostgreSQL']
  },
  {
    title: 'Tools & DevOps',
    icon: <Wrench size={24} />,
    skills: ['Git & GitHub', 'VS Code', 'Postman', 'Vite']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section bg-primary/5">
      <div className="container">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm mb-2 block">
            Technical Stack
          </span>
          <h2 className="text-4xl md:text-5xl">Skills & Expertise</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
