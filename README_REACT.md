# React Components Setup

This project uses React components for the Header and Footer, adapted from the Leveling Up Data repository.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build React components:
```bash
npm run build
```

This will compile the React components from `src/` into `static/js/main.js`.

3. The built files will be automatically served by Flask from the `static/` folder.

## Development

For development with auto-rebuild:
```bash
npm run dev
```

## Components

- `src/components/Header.jsx` - Navigation header component
- `src/components/Footer.jsx` - Footer component with social links and contact info
- `src/index.jsx` - Entry point that renders Header and Footer into the HTML

The components are rendered into `<div id="react-header">` and `<div id="react-footer">` in the HTML template.

