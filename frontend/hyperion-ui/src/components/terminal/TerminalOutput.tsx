import React, { useEffect, useRef } from 'react';
import { ScrollArea, ScrollAreaScrollbar, ScrollAreaThumb } from '@/components/ui/scroll-area';

type TerminalOutputProps = {
  lines: string[];
  announce: (message: string) => void;
};

const MAX_OUTPUT_ROWS = 80;

export default function TerminalOutput({
  lines,
  announce,
}: TerminalOutputProps) {
  const outputRef = useRef<HTMLPreElement>(null);

  // Announce new output to screen readers via the status region.
  useEffect(() => {
    if (lines.length > 0) {
      const lastLine = lines[lines.length - 1];
      announce(lastLine);
    }
  }, [lines, announce]);

  // Scroll to bottom when output changes.
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const displayLines = lines.slice(-MAX_OUTPUT_ROWS);

  return (
    <ScrollArea className="flex-1 min-h-[300px] border border-border bg-raised p-4">
      <pre
        ref={outputRef}
        className="m-0 whitespace-pre-wrap break-words text-sm font-mono text-foreground leading-relaxed"
      >
        {displayLines.map((line, index) => (
          <React.Fragment key={index}>
            {line}
            {index < displayLines.length - 1 ? '\n' : null}
          </React.Fragment>
        ))}
      </pre>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}
