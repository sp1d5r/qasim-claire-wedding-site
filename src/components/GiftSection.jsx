import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import QRCode from 'react-qr-code';
import './GiftSection.css';

const GiftSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="gift-section" id="gift" ref={ref}>
      <div className="gift-container">
        <motion.div
          className="gift-content"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>Honeymoon Fund</h2>
          <p className="gift-message">
            Your love, laughter, and company at our wedding is all we need. However, if you wish to help us celebrate with a gift, a contribution towards our honeymoon will be warmly received.
          </p>

          <div className="qr-code-container">
            <QRCode
              value="https://monzo.me/clairebicknell4"
              size={200}
              level="M"
              fgColor="#1a1a1a"
              bgColor="#fafafa"
            />
            <p className="qr-label">Scan to contribute</p>
            <a
              href="https://monzo.me/clairebicknell4"
              target="_blank"
              rel="noopener noreferrer"
              className="gift-link"
            >
              monzo.me/clairebicknell4
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GiftSection;
