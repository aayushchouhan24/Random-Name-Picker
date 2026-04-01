import { useEffect, useRef } from 'react';
import ConfettiGenerator from 'confetti-js';

const CONFETTI_COLORS = [
  [255, 87, 87],
  [255, 208, 80],
  [64, 216, 255],
  [255, 255, 255],
  [16, 24, 40],
];

export default function ConfettiLayer({ active }) {
  const canvasRef = useRef(null);
  const generatorRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return undefined;

    generatorRef.current?.clear();
    const generator = new ConfettiGenerator({
      target: canvasRef.current,
      max: 140,
      size: 1.25,
      animate: true,
      respawn: false,
      rotate: true,
      clock: 38,
      props: ['circle', 'square', 'triangle', 'line'],
      colors: CONFETTI_COLORS,
      width: window.innerWidth,
      height: window.innerHeight,
    });

    generator.render();
    generatorRef.current = generator;

    timerRef.current = window.setTimeout(() => {
      generator.clear();
      generatorRef.current = null;
      timerRef.current = null;
    }, 2600);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      generator.clear();
      generatorRef.current = null;
    };
  }, [active]);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50" />;
}
