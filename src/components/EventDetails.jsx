import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './EventDetails.css';

const EventDetails = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const photoRef = useRef(null);
  const photosInView = useInView(photoRef, { once: true, margin: '-50px' });

  const venue = {
    name: 'Lusty Glaze Beach',
    address: 'Lusty Glaze Road, Newquay, Cornwall TR7 3AE',
  };

  const timeline = [
    {
      time: '12:00 pm',
      title: 'Arrival',
      description: 'Please arrive from 12pm and ensure you take your seats 15 minutes before the ceremony begins.',
    },
    {
      time: '1:00 pm',
      title: 'Ceremony',
      description: 'This is it! Our big moment.',
    },
    {
      time: '1:40 pm',
      title: 'Cocktails, Canapés & Photos',
      description: 'Enjoy refreshments while we capture some special moments.',
    },
    {
      time: '3:00 pm',
      title: 'BBQ',
      description: 'Time to feast! Join us for a delicious BBQ.',
    },
    {
      time: '4:30 pm',
      title: 'Speeches',
      description: 'Hear from our loved ones.',
    },
    {
      time: '6:15 pm',
      title: 'Cutting of Cake',
      description: 'The sweet moment we\'ve all been waiting for!',
    },
    {
      time: '6:30 pm',
      title: 'Evening Reception',
      description: 'Let\'s get this party started!',
    },
    {
      time: '11:00 pm',
      title: 'Carriages',
      description: 'Safe travels home!',
    },
  ];

  return (
    <section className="event-details" id="details" ref={ref}>
      <div className="details-container">
        <motion.div
          className="details-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>The Venue</h2>
          <div className="section-divider">
            <span className="divider-line"></span>
            <span className="divider-ornament">❋</span>
            <span className="divider-line"></span>
          </div>
        </motion.div>

        <motion.div
          className="venue-content"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="venue-image">
            <img src="/venue-picture.webp" alt="Lusty Glaze Beach" />
          </div>
          <div className="venue-card">
            <h3 className="venue-name">{venue.name}</h3>
            <p className="venue-address">{venue.address}</p>
            <motion.a
              href="https://www.google.com/maps/place/Lusty+Glaze+Beach/@50.4209,-5.0786,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="event-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Map
            </motion.a>
          </div>
        </motion.div>

        <div className="photo-grid" ref={photoRef}>
          <motion.div
            className="photo-large"
            initial={{ opacity: 0, x: -120, scale: 0.9, rotate: -3 }}
            animate={photosInView ? { opacity: 1, x: 0, scale: 1, rotate: 0 } : {}}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              stiffness: 80,
              damping: 15
            }}
          >
            <img src="/timeline-1.webp" alt="Wedding celebration" />
          </motion.div>
          <motion.div
            className="photo-small"
            initial={{ opacity: 0, x: 120, y: 60, scale: 0.85, rotate: 3 }}
            animate={photosInView ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 } : {}}
            transition={{
              duration: 1,
              delay: 0.4,
              type: "spring",
              stiffness: 80,
              damping: 15
            }}
          >
            <img src="/timeline-2.webp" alt="Special moments" />
          </motion.div>
        </div>

        <motion.div
          className="timeline-section"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2>On the Day</h2>
          <div className="timeline-grid">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item-card"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <div className="timeline-time">{item.time}</div>
                <div className="timeline-dot-divider"></div>
                <h4 className="timeline-item-title">{item.title}</h4>
                <p className="timeline-item-description">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EventDetails;
