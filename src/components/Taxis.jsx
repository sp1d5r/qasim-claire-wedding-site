import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import './Taxis.css';

const Taxis = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="taxis" id="taxis" ref={ref}>
      <div className="taxis-container">
        <motion.div
          className="taxi-content"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h3>Taxis</h3>
          <p className="taxi-intro">
            Travelling to/from Lusty by taxi? Use one of these recommended companies:
          </p>
          <div className="taxi-grid">
            <div className="taxi-card">
              <div className="taxi-name">123</div>
              <a href="tel:01637851234" className="taxi-number">01637 851234</a>
            </div>
            <div className="taxi-card">
              <div className="taxi-name">A2B</div>
              <a href="tel:01637877777" className="taxi-number">01637 877777</a>
            </div>
            <div className="taxi-card">
              <div className="taxi-name">Go 2</div>
              <a href="tel:01637222888" className="taxi-number">01637 222888</a>
            </div>
            <div className="taxi-card">
              <div className="taxi-name">Newquay Cabs</div>
              <a href="tel:01637226224" className="taxi-number">01637 226224</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Taxis;
