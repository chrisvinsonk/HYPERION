import React from 'react';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'ok' | 'warn' | 'error' | 'info' | 'muted';
};

const variantStyles = {
  ok: 'text-accent bg-accent-tint/30 border border-accent/20',
  warn: 'text-warning bg-warning/10 border border-warning/20',
  error: 'text-error bg-error/10 border border-error/20',
  info: 'text-info bg-info/10 border border-info/20',
  muted: 'text-muted bg-transparent border-transparent',
} as const;

export default function Badge({
  children,
  variant = 'muted',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
