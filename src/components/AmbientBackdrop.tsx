import React from 'react';

interface AmbientBackdropProps {
  variant?: 'dark' | 'light';
}

export function AmbientBackdrop({ variant = 'dark' }: AmbientBackdropProps) {
  if (variant === 'light') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 -end-20 h-[420px] w-[420px] rounded-full opacity-20 blur-[90px]"
          style={{ background: 'radial-gradient(circle, #C8102E 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-28 -start-24 h-[460px] w-[460px] rounded-full opacity-55 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #D6C8AD 0%, transparent 72%)' }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-28 start-1/4 h-[440px] w-[440px] rounded-full opacity-28 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #C8102E 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-28 end-1/5 h-[420px] w-[420px] rounded-full opacity-14 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #F3EBDD 0%, transparent 70%)' }}
      />
    </div>
  );
}
