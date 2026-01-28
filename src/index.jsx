import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
import DescriptionText from './components/DescriptionText';
import FloatingLines from './components/FloatingLines';
import FormTooltips from './components/FormTooltips';
import './index.css';

// Render Header
const headerRoot = ReactDOM.createRoot(document.getElementById('react-header'));
if (headerRoot) {
  headerRoot.render(
    <React.StrictMode>
      <Header />
    </React.StrictMode>
  );
}

// Render Footer
const footerRoot = ReactDOM.createRoot(document.getElementById('react-footer'));
if (footerRoot) {
  footerRoot.render(
    <React.StrictMode>
      <Footer />
    </React.StrictMode>
  );
}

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

// Render Form Tooltips - wait for DOM to be ready
const formTooltipsMount = document.createElement('div');
formTooltipsMount.id = 'react-form-tooltips';
document.body.appendChild(formTooltipsMount);
const formTooltipsRoot = ReactDOM.createRoot(formTooltipsMount);
formTooltipsRoot.render(
  <React.StrictMode>
    <FormTooltips />
  </React.StrictMode>
);

