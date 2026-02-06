import React from 'react';
import ReactDOM from 'react-dom/client';
import DescriptionText from './components/DescriptionText';
import FloatingLines from './components/FloatingLines';
import './index.css';

// Render Floating Lines
const floatingLinesMount = document.getElementById('react-laser-flow');
if (floatingLinesMount) {
  const floatingLinesRoot = ReactDOM.createRoot(floatingLinesMount);
  floatingLinesRoot.render(
    <React.StrictMode>
      <FloatingLines />
    </React.StrictMode>
  );
}

// Render Description Text
const descriptionMount = document.getElementById('react-description-text');
if (descriptionMount) {
  const descriptionRoot = ReactDOM.createRoot(descriptionMount);
  descriptionRoot.render(
    <React.StrictMode>
      <DescriptionText />
    </React.StrictMode>
  );
}

