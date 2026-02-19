import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import './FAQ.css';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What's the dress code?",
      icon: "👗",
      answer: "Cocktail/Semi-formal! Oh and remember your dancing shoes!",
    },
    {
      question: "Is there a car park?",
      icon: "🚗",
      answer: "There is ample parking near the venue. The parking is less than 50 metres from the main entrance. Parking is not free. Parking is pay and display. Payment is available via cash, card & JustPark app.",
    },
    {
      question: "Gift List",
      icon: "🎁",
      answer: "Your love, laughter, and company at our wedding is all we need. However, if you wish to help us celebrate with a gift, a contribution towards our honeymoon will be warmly received.",
    },
    {
      question: "Are there steps?",
      icon: "🪜",
      answer: "Yes! The main entrance has 133 steps and a handrail. There is no lift and no ramp. There is no other access.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
                className={`faq-question ${openIndex === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-icon">{faq.icon}</span>
                <span className="faq-question-text">{faq.question}</span>
                <span className="faq-toggle">{openIndex === index ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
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
