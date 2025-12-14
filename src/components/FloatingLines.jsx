import { useEffect, useRef } from 'react';

const FloatingLines = () => {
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
    const lines = [];
    const numLines = 20;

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

    const initLines = () => {
      lines.length = 0;
      for (let i = 0; i < numLines; i++) {
        lines.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          length: 30 + Math.random() * 50,
          opacity: 0.1 + Math.random() * 0.3,
          color: `hsl(${200 + Math.random() * 60}, 70%, ${50 + Math.random() * 30}%)`,
        });
      }
    };

    const drawLine = (line) => {
      ctx.strokeStyle = line.color;
      ctx.globalAlpha = line.opacity;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(line.x, line.y);
      ctx.lineTo(line.x + line.length * Math.cos(line.vx * 10), line.y + line.length * Math.sin(line.vy * 10));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const updateLine = (line) => {
      line.x += line.vx;
      line.y += line.vy;

      if (line.x < 0) line.x = width;
      if (line.x > width) line.x = 0;
      if (line.y < 0) line.y = height;
      if (line.y > height) line.y = 0;
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(0, 0, width, height);

      lines.forEach((line) => {
        updateLine(line);
        drawLine(line);
      });

      animationFrame = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      resize();
      initLines();
    };

    resize();
    initLines();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'none',
        flexWrap: 'wrap',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        boxSizing: 'content-box',
        color: 'rgba(16, 24, 40, 1)',
        boxShadow: '0px 4px 12px 0px rgba(148, 56, 56, 0.15)',
      }}
    />
  );
};

export default FloatingLines;
