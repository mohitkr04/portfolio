import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function TiltCard({ children, className = '', disabled = false }: TiltCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const glare = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(59,130,246,0.16), transparent 60%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 10);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        disabled
          ? undefined
          : {
              transformStyle: 'preserve-3d',
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }
      }
      className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl ${className}`}
    >
      {!disabled && (
        <motion.div
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}
