import React, { useState, useRef, useEffect } from 'react';
import { Info } from 'lucide-react';

const Tooltip = ({ text, children, position = 'bottom-left' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (isVisible && tooltipRef.current && triggerRef.current) {
      const tooltip = tooltipRef.current;
      const trigger = triggerRef.current;
      const rect = trigger.getBoundingClientRect();
      
      // Position tooltip based on position prop
      switch (position) {
        case 'bottom-left':
          tooltip.style.left = '0';
          tooltip.style.top = '100%';
          tooltip.style.marginTop = '8px';
          break;
        case 'bottom-right':
          tooltip.style.right = '0';
          tooltip.style.top = '100%';
          tooltip.style.marginTop = '8px';
          break;
        case 'top-left':
          tooltip.style.left = '0';
          tooltip.style.bottom = '100%';
          tooltip.style.marginBottom = '8px';
          break;
        case 'top-right':
          tooltip.style.right = '0';
          tooltip.style.bottom = '100%';
          tooltip.style.marginBottom = '8px';
          break;
        default:
          tooltip.style.left = '0';
          tooltip.style.top = '100%';
          tooltip.style.marginTop = '8px';
      }
    }
  }, [isVisible, position]);

  return (
    <div className="relative inline-block" ref={triggerRef}>
      {children}
      <button
        type="button"
        className="absolute bottom-1 left-1 text-gray-400 hover:text-gray-600 transition-colors z-10"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
        aria-label="Information"
      >
        <Info size={16} />
      </button>
      {isVisible && (
        <div
          ref={tooltipRef}
          className="absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg max-w-xs pointer-events-none whitespace-normal"
          style={{ minWidth: '200px' }}
        >
          {text}
          <div className="absolute w-2 h-2 bg-gray-900 transform rotate-45 -top-1 left-4"></div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;

