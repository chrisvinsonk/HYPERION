import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SeparatorProps
  extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  decorative?: boolean;
}

export const Separator = React.forwardRef<
  HTMLHRElement,
  SeparatorProps
>(({ orientation = 'horizontal', className, decorative, ...props }, ref) => (
  <hr
    ref={ref}
    aria-orientation={orientation}
    aria-hidden={decorative ? true : undefined}
    className={cn(
      'shrink-0 border-muted-foreground',
      orientation === 'horizontal' ? 'w-full h-[1px]' : 'h-full w-[1px]',
      className,
    )}
    {...props}
  />
));
Separator.displayName = 'Separator';
