import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Education & Background</h2>
        
        <div className="about-grid">
          {portfolioData.education.map((edu, index) => (
            <motion.div 
              key={index} 
              className="card edu-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <h3>{edu.institution}</h3>
              <p className="edu-degree">{edu.degree}</p>
              {edu.location && <p className="edu-location">{edu.location}</p>}
              <div className="edu-duration pill">{edu.duration}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
