import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import QRCode from 'react-qr-code';
import './FAQ.css';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState([0, 1, 2, 3]);

  const faqs = [
    {
      question: "What's the dress code?",
      answer: "Cocktail/Semi-formal! Oh and remember your dancing shoes!",
    },
    {
      question: "Is there a car park?",
      answer: "There is ample parking near the venue. The parking is less than 50 metres from the main entrance. Parking is not free. Parking is pay and display. Payment is available via cash, card & JustPark app.",
    },
    {
      question: "Are there steps?",
      answer: "Yes! The main entrance has 133 steps and a handrail. There is no lift and no ramp. There is no other access.",
    },
    {
      question: "What about gifts?",
      answer: (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', paddingBottom: '1rem' }}>
          <p style={{ margin: 0, textAlign: 'center' }}>
            Your presence at our wedding is the greatest gift. However, if you wish to give something, a small contribution towards our honeymoon would be much appreciated.
          </p>
          <QRCode
            value="https://monzo.me/clairebicknell4"
            size={150}
            level="M"
            fgColor="#1a1a1a"
            bgColor="#fafafa"
          />
        </div>
      ),
    },
  ];

  const toggleFAQ = (index) => {
    if (openIndex.includes(index)) {
      setOpenIndex(openIndex.filter(i => i !== index));
    } else {
      setOpenIndex([...openIndex, index]);
    }
  };

  return (
    <section className="faq" id="faq" ref={ref}>
      <div className="faq-container">
        <motion.div
          className="faq-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>Q & A</h2>
          <div className="section-divider">
            <span className="divider-line"></span>
            <span className="divider-ornament">❋</span>
            <span className="divider-line"></span>
          </div>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="faq-item"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                className={`faq-question ${openIndex.includes(index) ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-question-text">{faq.question}</span>
                <span className="faq-toggle">{openIndex.includes(index) ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {openIndex.includes(index) && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {typeof faq.answer === 'string' ? <p>{faq.answer}</p> : faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="taxi-section"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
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

export default FAQ;
