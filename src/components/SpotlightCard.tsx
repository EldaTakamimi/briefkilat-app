import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
  asButton?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(94, 106, 210, 0.18)',
  onClick,
  asButton = false,
}) => {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  const spotlightBackground = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const baseClasses = `group relative overflow-hidden rounded-2xl linear-card border border-white/[0.08] border-t-white/[0.16] transition-colors ${className}`;

  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`${baseClasses} text-left`}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200"
          style={{ background: spotlightBackground }}
          aria-hidden="true"
        />
        <div className="relative z-10">{children}</div>
      </button>
    );
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={baseClasses}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200"
        style={{ background: spotlightBackground }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
