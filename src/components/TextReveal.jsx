import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const TextReveal = ({ text, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <span ref={ref} className={className}>
      <motion.span
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={isVisible ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
        transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
        style={{ display: 'inline-block' }}
      >
        {text}
      </motion.span>
    </span>
  );
};

export default TextReveal;

