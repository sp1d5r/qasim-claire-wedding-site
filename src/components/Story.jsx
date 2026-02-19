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
          className="welcome-content"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="welcome-image">
            <img src="/wedding-photo.webp" alt="Claire and Tom" />
          </div>
          <div className="welcome-text">
            <div className="story-header">
              <h2>{welcomeContent.title}</h2>
              <p className="story-intro">
                {welcomeContent.subtitle}
              </p>
            </div>
            <div className="welcome-message">
              <p>{welcomeContent.message}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
