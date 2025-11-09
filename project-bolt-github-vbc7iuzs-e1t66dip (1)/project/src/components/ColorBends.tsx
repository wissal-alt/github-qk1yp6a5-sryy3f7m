import { useEffect, useRef } from 'react';

interface ColorBendsProps {
  colors?: string[];
  rotation?: number;
  speed?: number;
  scale?: number;
  frequency?: number;
  warpStrength?: number;
  mouseInfluence?: number;
  parallax?: number;
  noise?: number;
  transparent?: boolean;
}

export default function ColorBends({
  colors = ['#ff5c7a', '#8a5cff', '#00ffd1'],
  rotation = 30,
  speed = 0.3,
  scale = 1.2,
  frequency = 1.4,
  warpStrength = 1.2,
  mouseInfluence = 0.8,
  parallax = 0.6,
  noise = 0.08,
  transparent = true,
}: ColorBendsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    const perlin = (x: number, y: number, t: number): number => {
      const n = Math.sin(x * 12.9898 + y * 78.233 + t * 0.05) * 43758.5453;
      return n - Math.floor(n);
    };

    const animate = () => {
      timeRef.current += speed;

      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      for (let i = 0; i < colors.length; i++) {
        const colorIndex = i;
        const color = colors[colorIndex];

        const offsetX = Math.sin(timeRef.current * 0.001 + i) * width * 0.3;
        const offsetY = Math.cos(timeRef.current * 0.0008 + i * 1.5) * height * 0.3;

        const mouseX = (mouseRef.current.x - 0.5) * width * mouseInfluence;
        const mouseY = (mouseRef.current.y - 0.5) * height * mouseInfluence;

        const x = centerX + offsetX + mouseX;
        const y = centerY + offsetY + mouseY;

        const size = Math.max(width, height) * scale * (0.8 + 0.2 * Math.sin(timeRef.current * 0.001 + i));

        const gradient = ctx.createRadialGradient(x, y, size * 0.2, x, y, size);
        const alpha = (0.3 + 0.2 * Math.sin(timeRef.current * 0.002 + i)) * (transparent ? 0.6 : 0.8);

        gradient.addColorStop(0, `${color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(0.5, `${color}${Math.round(alpha * 0.3).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(1, `${color}00`);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = gradient;
        ctx.fillRect(x - size, y - size, size * 2, size * 2);
        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', resizeCanvas);

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [colors, speed, scale, mouseInfluence, transparent]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
