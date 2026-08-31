import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Selected Works</h2>

        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="card project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: '8px 8px 0px #111111' }}
            >
              <div className="project-header">
                <h3>{project.name}</h3>
                <span className="project-year pill">{project.year}</span>
              </div>
              
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag-sm">{tag}</span>
                ))}
              </div>

              <p className="project-desc">{project.description}</p>
              
              <ul className="project-highlights">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>

              <div className="project-actions">
                <button className="btn btn-secondary disabled-btn" disabled>
                  Coming Soon <ExternalLink size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
