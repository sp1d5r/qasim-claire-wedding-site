import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Story.css';

const Story = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const welcomeContent = {
    title: 'Welcome',
    subtitle: 'We can\'t wait to share our special day with you!',
    message: 'Join us for a celebration of love, laughter, and happily ever after at the beautiful Lusty Glaze Beach in Cornwall.',
  };

  return (
    <section className="story" id="story" ref={ref}>
      <div className="story-container">
        <motion.div
          className="story-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>{welcomeContent.title}</h2>
          <div className="section-divider">
            <span className="divider-line"></span>
            <span className="divider-ornament">❋</span>
            <span className="divider-line"></span>
          </div>
          <p className="story-intro">
            {welcomeContent.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="welcome-message"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>{welcomeContent.message}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
