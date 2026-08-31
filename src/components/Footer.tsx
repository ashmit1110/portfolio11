import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          {portfolioData.name.toUpperCase()}
        </div>
        
        <p className="copyright">
          © {new Date().getFullYear()} {portfolioData.name}
        </p>

        <div className="footer-socials">
          <a href={`https://${portfolioData.contact.linkedin}`} target="_blank" rel="noreferrer" className="footer-link" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href={`https://${portfolioData.contact.github}`} target="_blank" rel="noreferrer" className="footer-link" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
