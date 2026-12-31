import React, { useEffect, useRef, useState } from 'react';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  variant?: 'dark' | 'light';
  className?: string;
  tilt?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function LiquidGlassCard({
  children,
  variant = 'dark',
  className = '',
  tilt = true,
  onClick,
}: LiquidGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 769px)').matches;
    setCanTilt(tilt && finePointer && !reduced && wide);
  }, [tilt]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({ x: px * 100, y: py * 100, active: true });

    if (canTilt) {
      const rotateY = (px - 0.5) * 9;
      const rotateX = (0.5 - py) * 9;
      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    setSpotlight((s) => ({ ...s, active: false }));
    if (ref.current) {
      ref.current.style.transform = '';
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        key: Date.now(),
      });
    }
    onClick?.(e);
  };

  const baseClass = variant === 'light' ? 'liquid-glass-light' : 'liquid-glass-dark';
  const sheenColor =
    variant === 'light'
      ? 'rgba(255, 252, 245, 0.55)'
      : 'rgba(243, 235, 221, 0.16)';

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`${baseClass} overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${sheenColor}, transparent 58%)`,
        }}
      />
      {ripple && (
        <span
          key={ripple.key}
          aria-hidden="true"
          className="ha-ripple-ring"
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() => setRipple(null)}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
