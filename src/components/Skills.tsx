import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Skills & Tools</h2>

        <div className="skills-layout">
          {Object.entries(portfolioData.skills).map(([category, skillsList]) => (
            <div key={category} className="skill-category">
              <h3 className="category-title">{category.replace(/([A-Z])/g, ' $1').trim()}</h3>
              <motion.div 
                className="skills-wrapper"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {skillsList.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    className="skill-pill"
                    variants={itemVariants}
                    whileHover={{ y: -5, backgroundColor: 'var(--primary)' }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
