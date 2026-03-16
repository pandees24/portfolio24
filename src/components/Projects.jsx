import { motion } from 'framer-motion';
import { ExternalLink, Github, BarChart3, Calendar, Home } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'StockPredictor',
    description: 'High-accuracy stock price forecasting system using LSTM networks and real-time market data analysis.',
    tech: ['Python', 'TensorFlow', 'Scikit-Learn', 'Pandas'],
    github: 'https://github.com/pandees24',
    color: 'from-blue-600/20 to-cyan-600/20',
    icon: <BarChart3 className="text-blue-400" size={32} />,
    metric: '94% Accuracy'
  },
  {
    title: 'SmartStudyPlanner',
    description: 'AI-driven educational platform that generates personalized study schedules based on student performance and deadlines.',
    tech: ['React.js', 'Flask', 'SQLAlchemy', 'NLP'],
    github: 'https://github.com/pandees24',
    color: 'from-purple-600/20 to-pink-600/20',
    icon: <Calendar className="text-purple-400" size={32} />,
    metric: '30% Faster Learning'
  },
  {
    title: 'PropertyValueEstimator',
    description: 'Machine learning model for predicting real estate values using regression analysis and geographical data.',
    tech: ['Python', 'XGBoost', 'Matplotlib', 'Flask'],
    github: 'https://github.com/pandees24',
    color: 'from-green-600/20 to-emerald-600/20',
    icon: <Home className="text-green-400" size={32} />,
    metric: '98% R2 Score'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section relative">
      <div className="container">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl">Featured Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              className="glass rounded-3xl overflow-hidden group border border-white/10 transition-all flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center p-8`}>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {project.icon}
                </motion.div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{project.metric}</span>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-text-muted mb-6 line-clamp-3 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-text-main">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                >
                  Source Code <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
