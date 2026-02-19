import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-names">Claire & Tom</div>
          <div className="footer-divider">
            <span className="divider-line"></span>
            <span className="divider-ornament">❋</span>
            <span className="divider-line"></span>
          </div>
          <div className="footer-date">November 26th, 2026</div>
          <div className="footer-hashtag">#ClaireAndTom2026</div>
        </motion.div>

        <div className="footer-bottom">
          <p>&copy; 2026 Claire & Tom. All rights reserved.</p>
          <p className="footer-love">Made with love for a special day</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
