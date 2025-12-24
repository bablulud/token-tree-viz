import { useState, useEffect } from 'react';

const DecryptedText = ({ 
  text, 
  speed = 60, 
  maxIterations = 15, 
  sequential = false,
  revealDirection = 'start', // 'start' or 'end'
  className = '',
  encryptedClassName = '',
  animateOn = 'mount' // 'mount', 'hover', 'click'
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

  const getRandomChar = () => {
    return chars[Math.floor(Math.random() * chars.length)];
  };

  const decrypt = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    let iterations = 0;
    const targetText = text;
    const textLength = targetText.length;

    const interval = setInterval(() => {
      let newText = '';
      
      for (let i = 0; i < textLength; i++) {
        let shouldReveal = false;
        
        if (sequential) {
          if (revealDirection === 'start') {
            // Reveal from start (left to right)
            shouldReveal = iterations >= (i * maxIterations / textLength);
          } else {
            // Reveal from end (right to left)
            shouldReveal = iterations >= ((textLength - 1 - i) * maxIterations / textLength);
          }
        } else {
          shouldReveal = iterations >= maxIterations;
        }
        
        if (shouldReveal) {
          newText += targetText[i];
        } else {
          newText += getRandomChar();
        }
      }

      setDisplayText(newText);
      iterations++;

      if (iterations >= maxIterations) {
        setDisplayText(targetText);
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOn === 'mount') {
      decrypt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (animateOn === 'hover' && isHovered && !isAnimating) {
      decrypt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered]);

  useEffect(() => {
    if (animateOn === 'click' && isClicked && !isAnimating) {
      decrypt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClicked]);

  const handleMouseEnter = () => {
    if (animateOn === 'hover') {
      setIsHovered(true);
    }
  };

  const handleClick = () => {
    if (animateOn === 'click') {
      setIsClicked(true);
    }
  };

  const isEncrypted = displayText !== text;

  return (
    <span
      className={isEncrypted ? encryptedClassName : className}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{ cursor: animateOn === 'click' ? 'pointer' : 'default' }}
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;




