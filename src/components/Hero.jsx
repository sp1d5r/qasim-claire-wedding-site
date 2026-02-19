import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <motion.div
        className="hero-content"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-date" variants={fadeInUp}>
          Are Getting Married!
        </motion.div>

        <motion.h1 className="hero-names" variants={fadeInUp}>
          Claire <span className="ampersand">&</span> Tom
        </motion.h1>

        <motion.div className="hero-divider" variants={fadeInUp}>
          <span className="divider-line"></span>
          <span className="divider-ornament">✦</span>
          <span className="divider-line"></span>
        </motion.div>

        <motion.div className="hero-wedding-date" variants={fadeInUp}>
          <div className="date-number">26</div>
          <div className="date-details">
            <div className="date-month">November</div>
            <div className="date-year">2026</div>
          </div>
        </motion.div>

        <motion.div className="hero-location" variants={fadeInUp}>
          Lusty Glaze Beach, Newquay, Cornwall
        </motion.div>

        <motion.div className="scroll-indicator" variants={fadeInUp}>
          <div className="scroll-line"></div>
          <div className="scroll-text">Scroll</div>
        </motion.div>
      </motion.div>

      <div className="hero-pattern"></div>
    </section>
  );
};

export default Hero;
