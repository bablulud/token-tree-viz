import { useEffect, useRef } from 'react';

const COLOR_SCHEMES = {
  default: [
    [255, 121, 198],
    [139, 92, 246],
    [99, 102, 241],
  ],
  blue: [
    [59, 130, 246],
    [96, 165, 250],
    [147, 197, 253],
  ],
  green: [
    [34, 197, 94],
    [74, 222, 128],
    [134, 239, 172],
  ],
  warm: [
    [239, 68, 68],
    [249, 115, 22],
    [251, 146, 60],
  ],
  cool: [
    [6, 182, 212],
    [14, 165, 233],
    [59, 130, 246],
  ],
  monochrome: [
    [59, 130, 246],
    [59, 130, 246],
    [59, 130, 246],
  ],
};

const hexToRgb = (hex = '') => {
  const normalized = hex.replace('#', '').trim();
  if (normalized.length === 3) {
    const expanded = normalized
      .split('')
      .map((char) => `${char}${char}`)
      .join('');
    return hexToRgb(expanded);
  }
  if (normalized.length !== 6) {
    return null;
  }
  const bigint = Number.parseInt(normalized, 16);
  return [
    (bigint >> 16) & 255,
    (bigint >> 8) & 255,
    bigint & 255,
  ];
};

const LaserFlow = ({
  className = '',
  style = {},
  beamCount = 2,
  particleCount = 60,
  speed = 1.5,
  glowIntensity = 35,
  colorScheme = 'green',
  color,
  horizontalBeamOffset = 0,
  verticalBeamOffset = 0,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;

    if (!canvas || !parent) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animationFrame;
    let time = 0;
    const beams = [];
    const particles = [];

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initBeams = () => {
      beams.length = 0;
      const customColor = color ? hexToRgb(color) : null;
      const colors = customColor
        ? [customColor, customColor, customColor]
        : COLOR_SCHEMES[colorScheme] || COLOR_SCHEMES.default;

      Array.from({ length: Math.max(1, beamCount) }).forEach((_, index) => {
        beams.push({
          y:
            Math.min(
              0.95,
              Math.max(0.05, (index + 1) / (beamCount + 1) + verticalBeamOffset),
            ),
          color: colors[index % colors.length],
          phase: index / Math.max(1, beamCount),
          speed: 0.8 + Math.random() * 0.4 + horizontalBeamOffset,
        });
      });
    };

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.3 + Math.random() * 0.7,
      size: 1 + Math.random() * 2,
      opacity: 0.25 + Math.random() * 0.5,
      beamIndex: Math.floor(Math.random() * beams.length),
    });

    const initParticles = () => {
      particles.length = 0;
      Array.from({ length: Math.max(0, particleCount) }).forEach(() => {
        particles.push(createParticle());
      });
    };

    const drawBeam = (beam) => {
      const yPos = height * beam.y;
      const flowPhase =
        (time * beam.speed * speed + beam.phase * Math.PI * 2) % (Math.PI * 2);
      const gradient = ctx.createLinearGradient(0, yPos, width, yPos);
      const [r, g, b] = beam.color;
      const glowPos = (Math.sin(flowPhase) + 1) / 2;

      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      gradient.addColorStop(Math.max(0, glowPos - 0.2), `rgba(${r}, ${g}, ${b}, 0.1)`);
      gradient.addColorStop(glowPos, `rgba(${r}, ${g}, ${b}, 0.6)`);
      gradient.addColorStop(Math.min(1, glowPos + 0.2), `rgba(${r}, ${g}, ${b}, 0.1)`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.shadowBlur = glowIntensity;
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.65)`;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, yPos);
      ctx.lineTo(width, yPos);
      ctx.stroke();

      ctx.shadowBlur = glowIntensity * 1.5;
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.35)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawParticles = () => {
      particles.forEach((particle) => {
        const beam = beams[particle.beamIndex];
        const [r, g, b] = beam.color;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        particle.x += particle.speed;
        if (particle.x > width + 10) {
          particle.x = -10;
          particle.y = height * beam.y + (Math.random() - 0.5) * height * 0.2;
        }
      });
    };

    const animate = () => {
      time += 0.016;
      ctx.fillStyle = 'rgba(255, 255, 255, 1)';
      ctx.fillRect(0, 0, width, height);
      beams.forEach(drawBeam);
      drawParticles();
      animationFrame = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      resize();
    };

    resize();
    initBeams();
    initParticles();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    beamCount,
    colorScheme,
    glowIntensity,
    horizontalBeamOffset,
    particleCount,
    speed,
    verticalBeamOffset,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        opacity: 0.95,
        transition: 'all 0.3s ease',
        ...style,
      }}
    />
  );
};

export default LaserFlow;

