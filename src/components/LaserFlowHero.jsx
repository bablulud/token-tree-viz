import { useRef } from 'react';

const containerStyle = {
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  backgroundColor: '#ffffff',
};

const overlayStyle = {
  position: 'absolute',
  top: '0px',
  left: '0px',
  width: '86%',
  maxWidth: '960px',
  padding: '2rem 2.5rem',
  background: 'rgba(6, 0, 16, 0.8)',
  borderRadius: '24px',
  border: '2px solid #FF79C6',
  color: '#ffffff',
  textAlign: 'center',
  display: 'none',
  flexDirection: 'column',
  gap: '1rem',
  zIndex: 6,
  boxShadow: '0 20px 70px rgba(0, 0, 0, 0.45)',
};

const labelStyle = {
  fontSize: '0.75rem',
  letterSpacing: '0.25em',
  textTransform: 'uppercase',
  color: '#FF79C6',
};

const titleStyle = {
  fontSize: '2rem',
  lineHeight: 1.2,
  fontWeight: 700,
  margin: 0,
};

const descriptionStyle = {
  margin: 0,
  fontSize: '1rem',
  lineHeight: 1.6,
  color: 'rgba(248, 250, 252, 0.88)',
};

const revealImageStyle = {
  position: 'absolute',
  top: '-45%',
  left: 0,
  width: '100%',
  zIndex: 5,
  mixBlendMode: 'lighten',
  opacity: 0.35,
  pointerEvents: 'none',
  '--mx': '-9999px',
  '--my': '-9999px',
  WebkitMaskImage:
    'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
  maskImage:
    'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
};

const LaserFlowHero = () => {
  const revealImgRef = useRef(null);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const img = revealImgRef.current;
    if (img) {
      img.style.setProperty('--mx', `${x}px`);
      img.style.setProperty('--my', `${y + rect.height * 0.5}px`);
    }
  };

  const handleMouseLeave = () => {
    const img = revealImgRef.current;
    if (img) {
      img.style.setProperty('--mx', '-9999px');
      img.style.setProperty('--my', '-9999px');
    }
  };

  return (
    <div
      style={containerStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div style={overlayStyle}>
        <span style={labelStyle}>Explore how large language models</span>
        <h2 style={titleStyle}>Visualize branching probabilities & decision paths</h2>
        <p style={descriptionStyle}>
          Watch the LaserFlow canvas respond as you explore. Hover to reveal hidden
          layers, understand branching beams, and feel how the model distributes its
          attention with every token.
        </p>
      </div>

      <img
        ref={revealImgRef}
        src="https://images.unsplash.com/photo-1470162901818-93aa23781303?auto=format&fit=crop&w=1400&q=80"
        alt="Laser flow reveal effect"
        style={revealImageStyle}
        loading="lazy"
      />
    </div>
  );
};

export default LaserFlowHero;



