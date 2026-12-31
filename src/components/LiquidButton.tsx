import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'glass-dark' | 'glass-light' | 'ghost-dark' | 'ghost-light';

interface CommonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  magnetic?: boolean;
  ariaLabel?: string;
}

type LiquidButtonProps =
  | (CommonProps & {
      as?: 'button';
      type?: 'button' | 'submit' | 'reset';
      onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
      disabled?: boolean;
    })
  | (CommonProps & {
      as: 'a';
      href: string;
      target?: string;
      rel?: string;
      onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    })
  | (CommonProps & {
      as: 'link';
      to: string;
      onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    });

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C8102E] text-[#F3EBDD] border border-[#DF1D3C]/50 hover:bg-[#DF1D3C] shadow-[inset_0_1px_0_rgba(243,235,221,0.35),0_10px_28px_-12px_rgba(200,16,46,0.75)]',
  'glass-dark':
    'bg-[#F3EBDD]/10 text-[#F3EBDD] border border-[#F3EBDD]/24 hover:bg-[#F3EBDD]/18 backdrop-blur-md shadow-[inset_0_1px_0_rgba(243,235,221,0.32)]',
  'glass-light':
    'bg-[#0B0B0C]/6 text-[#0B0B0C] border border-[#0B0B0C]/16 hover:bg-[#0B0B0C]/12 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,252,245,0.85)]',
  'ghost-dark':
    'bg-transparent text-[#F3EBDD] border border-[#F3EBDD]/25 hover:border-[#C8102E] hover:text-[#F3EBDD] hover:bg-[#C8102E]/15',
  'ghost-light':
    'bg-transparent text-[#0B0B0C] border border-[#0B0B0C]/22 hover:border-[#C8102E] hover:text-[#C8102E] hover:bg-[#C8102E]/6',
};

export function LiquidButton(props: LiquidButtonProps) {
  const { children, variant = 'primary', className = '', magnetic = true, ariaLabel } = props;
  const wrapRef = useRef<HTMLElement>(null);
  const [canMagnet, setCanMagnet] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanMagnet(magnetic && fine && !reduced);
  }, [magnetic]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canMagnet || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    wrapRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (wrapRef.current) {
      wrapRef.current.style.transform = '';
    }
  };

  const triggerRipple = (e: React.MouseEvent<HTMLElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: Date.now(),
    });
  };

  const classes = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out active:scale-[0.98] ${VARIANT_CLASSES[variant]} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F3EBDD]/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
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
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (props.as === 'link') {
    return (
      <Link
        ref={wrapRef as React.RefObject<HTMLAnchorElement>}
        to={props.to}
        aria-label={ariaLabel}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={(e) => {
          triggerRipple(e);
          props.onClick?.(e);
        }}
        className={classes}
      >
        {inner}
      </Link>
    );
  }

  if (props.as === 'a') {
    return (
      <a
        ref={wrapRef as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={(e) => {
          triggerRipple(e);
          props.onClick?.(e);
        }}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={wrapRef as React.RefObject<HTMLButtonElement>}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      aria-label={ariaLabel}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={(e) => {
        triggerRipple(e);
        props.onClick?.(e);
      }}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {inner}
    </button>
  );
}
