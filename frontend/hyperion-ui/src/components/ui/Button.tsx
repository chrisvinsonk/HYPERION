import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium';
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
  asChild?: boolean;
};

const variantStyles = {
  primary:
    'bg-accent text-[080a08] border-none font-medium py-2 px-4 rounded hover:bg-accent/90 disabled:opacity-50 disabled:pointer-events-none',
  secondary:
    'border border-border-strong bg-transparent text-text font-medium py-2 px-4 rounded hover:bg-raised disabled:opacity-50 disabled:pointer-events-none',
  ghost:
    'text-muted font-medium py-2 px-4 rounded hover:bg-raised disabled:opacity-50 disabled:pointer-events-none',
} as const;

const sizeStyles = {
  small: 'px-2.5 py-1.5 text-xs',
  medium: 'px-4 py-2 text-sm',
} as const;

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  'aria-label': ariaLabel,
  asChild = false,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 font-medium rounded ${variantStyles[variant]} ${sizeStyles[size]}`;
  const Tag = asChild ? 'span' : 'button';

  return (
    <Tag
      type={asChild ? undefined : type}
      onClick={onClick}
      disabled={asChild ? undefined : disabled}
      className={base}
      aria-label={ariaLabel}
      style={{
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {children}
    </Tag>
  );
}
