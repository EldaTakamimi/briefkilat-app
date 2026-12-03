import React from 'react';
import { motion } from 'motion/react';

export type AtmosphereTone = 'indigo' | 'amber' | 'emerald' | 'crimson-pulse';

interface AppAtmosphereProps {
  tone: AtmosphereTone;
  isDaylight?: boolean;
}

export const AppAtmosphere: React.FC<AppAtmosphereProps> = ({
  tone,
  isDaylight = false,
}) => {
  if (isDaylight) {
    return null;
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* 1. 40x40 Architectural Crosshair Hairline Grid masked radially */}
      <div className="absolute inset-0 architectural-grid" />

      {/* 2. Anodized Micro-Grain SVG Noise Overlay (opacity: 0.03) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="briefkilat-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#briefkilat-noise)" />
      </svg>

      {/* 3. Context-Reactive Volumetric Top Light Cones */}
      {/* Indigo (#5E6AD2) — Default / Key Points */}
      <motion.div
        initial={false}
        animate={{ opacity: tone === 'indigo' ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(94, 106, 210, 0.24) 0%, transparent 75%)',
        }}
      />

      {/* Amber (#F59E0B) — Trap Router */}
      <motion.div
        initial={false}
        animate={{ opacity: tone === 'amber' ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(245, 158, 11, 0.22) 0%, transparent 75%)',
        }}
      />

      {/* Emerald (#10B981) — Contekan 5 Detik */}
      <motion.div
        initial={false}
        animate={{ opacity: tone === 'emerald' ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(16, 185, 129, 0.22) 0%, transparent 75%)',
        }}
      />

      {/* Pulsing Crimson (#EF4444) — Final 3s of Latihan 15 Detik */}
      <motion.div
        initial={false}
        animate={
          tone === 'crimson-pulse'
            ? { opacity: [0.65, 1, 0.65] }
            : { opacity: 0 }
        }
        transition={
          tone === 'crimson-pulse'
            ? { duration: 0.85, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.35 }
        }
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 0%, rgba(239, 68, 68, 0.26) 0%, transparent 78%)',
        }}
      />
    </div>
  );
};
