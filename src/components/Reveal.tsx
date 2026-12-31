import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'start' | 'none';
  isRtl?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  isRtl = false,
}: RevealProps) {
  const initialX = direction === 'start' ? (isRtl ? 28 : -28) : 0;
  const initialY = direction === 'up' ? 20 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
