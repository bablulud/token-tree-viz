import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MousePointerClick } from 'lucide-react';

const SuccessParticles = ({ buttonRef }) => {
  const rect = buttonRef.current?.getBoundingClientRect();

  if (!rect) {
    return null;
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  return (
    <AnimatePresence>
      {Array.from({ length: 6 }).map((_, index) => (
        <motion.div
          key={index}
          className="fixed w-1 h-1 bg-black dark:bg-white rounded-full pointer-events-none z-50"
          style={{ left: centerX, top: centerY }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            x: [0, (index % 2 ? 1 : -1) * (Math.random() * 50 + 20)],
            y: [0, -Math.random() * 50 - 20],
            opacity: [0, 1, 0],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
            ease: 'easeOut',
          }}
        />
      ))}
    </AnimatePresence>
  );
};

const ParticleButton = ({
  label = 'Generate Tree',
  className = '',
  successDuration = 1000,
  onClick,
  onSuccess,
  ...props
}) => {
  const [showParticles, setShowParticles] = useState(false);
  const buttonRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = (event) => {
    if (typeof onClick === 'function') {
      onClick(event);
    }

    if (event.defaultPrevented) {
      return;
    }

    const form = buttonRef.current?.closest('form');

    setShowParticles(true);
    timeoutRef.current = window.setTimeout(() => {
      setShowParticles(false);
    }, successDuration);

    if (typeof onSuccess === 'function') {
      onSuccess();
    }

    if (form) {
      form.requestSubmit();
    }
  };

  const buttonClasses = [
    'inline-flex',
    'justify-center',
    'items-center',
    'gap-2',
    'py-3',
    'px-6',
    'sm:py-2.5',
    'sm:px-6',
    'border',
    'border-transparent',
    'shadow-sm',
    'text-sm',
    'sm:text-base',
    'font-medium',
    'rounded-md',
    'text-white',
    'bg-blue-600',
    'hover:bg-blue-700',
    'active:bg-blue-800',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'focus:ring-blue-500',
    'transition-transform',
    'duration-150',
    'min-h-[44px]',
    'w-full',
    'sm:w-auto',
    'touch-manipulation',
    'relative',
    showParticles ? 'scale-95' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <button
        type="button"
        ref={buttonRef}
        onClick={handleClick}
        className={buttonClasses}
        {...props}
      >
        {label}
        <MousePointerClick className="hidden sm:block h-4 w-4" aria-hidden="true" />
      </button>
      {showParticles && <SuccessParticles buttonRef={buttonRef} />}
    </>
  );
};

export default ParticleButton;

