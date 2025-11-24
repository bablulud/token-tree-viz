import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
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

