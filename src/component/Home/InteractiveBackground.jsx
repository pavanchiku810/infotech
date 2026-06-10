import React, { useEffect, useRef } from 'react';
import '../pages-css/InteractiveBackground.css';

const InteractiveBackground = () => {
  const shapesRef = useRef([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);

  useEffect(() => {
    const shapes = shapesRef.current;

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      timeRef.current += 0.01;
      const t = timeRef.current;
      const mouse = mouseRef.current;

      shapes.forEach((shape, i) => {
        if (!shape) return;
        const rect = shape.getBoundingClientRect();
        const shapeX = rect.left + rect.width / 2;
        const shapeY = rect.top + rect.height / 2;

        const dx = mouse.x - shapeX;
        const dy = mouse.y - shapeY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const floatX = Math.sin(t + i * 1.5) * 15;
        const floatY = Math.cos(t + i * 2) * 15;
        const floatRotate = Math.sin(t + i) * 10;

        let moveX = floatX;
        let moveY = floatY;
        let rotate = floatRotate;
        let scale = 1;
        let opacity = 0.12;

        if (distance < 400) {
          const force = (400 - distance) / 400;
          const repelX = -dx * force * 0.6;
          const repelY = -dy * force * 0.6;
          moveX += repelX;
          moveY += repelY;
          rotate += dx * force * 1.2;
          scale = 1 + force * 0.4;
          opacity = 0.12 + force * 0.88;
        }

        shape.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg) scale(${scale})`;
        shape.style.opacity = opacity;
      });
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const generateShapes = () => {
    const types = ['circle', 'triangle', 'cube'];
    const result = [];
    for (let i = 0; i < 27; i++) {
      const type = types[i % 3];
      const top = (5 + Math.random() * 80).toFixed(0) + '%';
      const left = (3 + Math.random() * 70).toFixed(0) + '%';
      const size = 60 + Math.floor(Math.random() * 120);
      result.push({ type, top, left, size });
    }
    return result;
  };

  const shapes = generateShapes();

  return (
    <div className="interactive-bg">
      {shapes.map((shape, index) => (
        <div
          key={index}
          ref={(el) => (shapesRef.current[index] = el)}
          className={`shape shape-${shape.type}`}
          style={{
            top: shape.top,
            ...(shape.left ? { left: shape.left } : {}),
            ...(shape.right ? { right: shape.right } : {}),
            width: shape.size + 'px',
            height: shape.size + 'px',
          }}
        />
      ))}
    </div>
  );
};

export default InteractiveBackground;
