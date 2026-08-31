import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section container" id="hero">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="hero-name">{portfolioData.name}</h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="hero-headline">{portfolioData.headline}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="hero-intro">{portfolioData.about}</p>
        </motion.div>

        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={20} />
          </a>
          <a href={`mailto:${portfolioData.contact.email}`} className="btn btn-secondary">
            Contact Me <Mail size={20} />
          </a>
          
          <div className="hero-socials">
            <a href={`https://${portfolioData.contact.linkedin}`} target="_blank" rel="noreferrer" className="btn social-btn" aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href={`https://${portfolioData.contact.github}`} target="_blank" rel="noreferrer" className="btn social-btn" aria-label="GitHub">
              <FaGithub size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="hero-image-wrapper"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <img src="/ashmit.jpeg" alt="Ashmit Gupta" className="hero-image" />
      </motion.div>
    </section>
  );
};

export default Hero;
