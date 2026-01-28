import React, { useEffect } from 'react';

const FormTooltips = () => {
  useEffect(() => {
    // Wait for DOM to be fully loaded
    const initTooltips = () => {
      const tooltipConfigs = [
        {
          selector: '[name="prompt"]',
          text: 'Enter the initial text prompt that will be used to generate the token tree. The model will continue from this prompt.'
        },
        {
          selector: '[name="number_of_runs"]',
          text: 'Number of times to run the model and sample tokens. Higher values create more branching paths in the tree.'
        },
        {
          selector: '[name="max_tokens"]',
          text: 'Maximum number of tokens to generate in each path. Controls how deep the tree will be.'
        },
        {
          selector: '[name="top_logprobs"]',
          text: 'Number of alternative token candidates to show at each step. Shows the top N most likely tokens.'
        },
        {
          selector: '[name="seed"]',
          text: 'Random seed for reproducibility. Use -1 for random behavior, or a specific number for consistent results.'
        },
        {
          selector: '[name="show_token_id"]',
          text: 'Display the token ID (numeric identifier) for each token in the visualization.'
        },
        {
          selector: '[name="show_log_prob"]',
          text: 'Show the log probability score for each token, indicating how likely the model thinks it is.'
        },
        {
          selector: '[name="show_gen_count"]',
          text: 'Display how many times each path was generated across all runs, showing frequency of each branch.'
        },
        {
          selector: '[name="show_message"]',
          text: 'Show the full completion text for each path in the tree visualization.'
        },
        {
          selector: '[name="top_down_tree"]',
          text: 'Display the tree in top-down orientation instead of left-to-right, with the root at the top.'
        }
      ];

      tooltipConfigs.forEach(({ selector, text }) => {
        const field = document.querySelector(selector);
        if (field) {
          // For checkboxes, find the parent div with "relative flex items-start"
          const isCheckbox = field.type === 'checkbox';
          let wrapper;
          
          if (isCheckbox) {
            wrapper = field.closest('.relative.flex.items-start');
          } else {
            wrapper = field.closest('.input-wrapper') || field.closest('.relative');
          }
          
          if (wrapper) {
            // Check if tooltip already exists
            if (wrapper.querySelector('.tooltip-icon-wrapper')) return;
            
            // Ensure wrapper has relative positioning
            if (getComputedStyle(wrapper).position === 'static') {
              wrapper.style.position = 'relative';
            }
            
            // Create tooltip container
            const tooltipWrapper = document.createElement('div');
            tooltipWrapper.className = 'tooltip-icon-wrapper';
            tooltipWrapper.style.position = 'absolute';
            // Position lower for input fields, keep at bottom for checkboxes
            tooltipWrapper.style.bottom = isCheckbox ? '4px' : '12px';
            tooltipWrapper.style.left = '4px';
            tooltipWrapper.style.zIndex = '10';
            
            // Create icon button
            const iconButton = document.createElement('button');
            iconButton.type = 'button';
            iconButton.className = 'text-gray-400 hover:text-gray-600 transition-colors';
            iconButton.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            `;
            iconButton.setAttribute('aria-label', 'Information');
            
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip-content';
            tooltip.style.cssText = `
              position: absolute;
              bottom: 100%;
              left: 0;
              margin-bottom: 8px;
              padding: 12px;
              font-size: 14px;
              color: white;
              background-color: #111827;
              border-radius: 8px;
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
              min-width: 200px;
              max-width: 300px;
              white-space: normal;
              pointer-events: none;
              opacity: 0;
              transform: translateY(4px);
              transition: opacity 0.2s, transform 0.2s;
              z-index: 50;
            `;
            tooltip.textContent = text;
            
            // Add arrow
            const arrow = document.createElement('div');
            arrow.style.cssText = `
              position: absolute;
              top: 100%;
              left: 16px;
              width: 0;
              height: 0;
              border-left: 6px solid transparent;
              border-right: 6px solid transparent;
              border-top: 6px solid #111827;
            `;
            tooltip.appendChild(arrow);
            
            // Show/hide tooltip
            let timeout;
            const showTooltip = () => {
              clearTimeout(timeout);
              tooltip.style.opacity = '1';
              tooltip.style.transform = 'translateY(0)';
            };
            const hideTooltip = () => {
              timeout = setTimeout(() => {
                tooltip.style.opacity = '0';
                tooltip.style.transform = 'translateY(4px)';
              }, 100);
            };
            
            iconButton.addEventListener('mouseenter', showTooltip);
            iconButton.addEventListener('mouseleave', hideTooltip);
            tooltip.addEventListener('mouseenter', showTooltip);
            tooltip.addEventListener('mouseleave', hideTooltip);
            
            tooltipWrapper.appendChild(iconButton);
            tooltipWrapper.appendChild(tooltip);
            wrapper.appendChild(tooltipWrapper);
          }
        }
      });
    };

    // Try immediately and also on DOMContentLoaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initTooltips);
    } else {
      initTooltips();
    }
    
    // Also try after a short delay to ensure form is rendered
    setTimeout(initTooltips, 500);
  }, []);

  return null;
};

export default FormTooltips;

