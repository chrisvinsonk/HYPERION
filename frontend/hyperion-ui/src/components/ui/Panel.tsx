import React from 'react';

type PanelProps = {
  children: React.ReactNode;
  padded?: boolean;
  raised?: boolean;
  className?: string;
};

export default function Panel({
  children,
  padded = true,
  raised = false,
  className,
}: PanelProps) {
  return (
    <section
      className={`rounded border border-border bg-panel ${raised ? 'bg-raised' : ''} ${padded ? 'p-6' : ''} ${className ?? ''}`}
    >
      {children}
    </section>
  );
}
