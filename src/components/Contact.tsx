import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Let's Build Something</h2>
        
        <div className="contact-layout">
          <div className="contact-info card">
            <h3 className="contact-heading">Have an idea, project, or opportunity? Let's connect.</h3>
            
            <div className="contact-links">
              <a href={`mailto:${portfolioData.contact.email}`} className="contact-item">
                <Mail className="contact-icon" />
                <span>{portfolioData.contact.email}</span>
              </a>
              
              <a href={`tel:${portfolioData.contact.mobile.replace(/\s/g, '')}`} className="contact-item">
                <Phone className="contact-icon" />
                <span>{portfolioData.contact.mobile}</span>
              </a>
              
              <a href={`https://${portfolioData.contact.linkedin}`} target="_blank" rel="noreferrer" className="contact-item">
                <FaLinkedin className="contact-icon" />
                <span>LinkedIn</span>
              </a>
              
              <a href={`https://${portfolioData.contact.github}`} target="_blank" rel="noreferrer" className="contact-item">
                <FaGithub className="contact-icon" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          
          <div className="contact-form card">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" className="form-input" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" className="form-input" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={4} placeholder="Your Message" className="form-input"></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
