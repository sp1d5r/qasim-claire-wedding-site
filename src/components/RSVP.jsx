import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import './RSVP.css';

const RSVP = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });


  return (
    <section className="rsvp" id="rsvp" ref={ref}>
      <div className="rsvp-container">
        <motion.div
          className="rsvp-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>Let us know</h2>
          <div className="section-divider">
            <span className="divider-line"></span>
            <span className="divider-ornament">❋</span>
            <span className="divider-line"></span>
          </div>
          <p className="rsvp-intro">
            Please RSVP to Claire & Tom by 1st September 2026
          </p>
          <a href="tel:07540848232" className="rsvp-phone">07540 848232</a>
          <p className="rsvp-note">
            Please make us aware if you or your family have any allergies we need to know about.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default RSVP;
