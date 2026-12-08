import React, { useEffect, useRef } from 'react';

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
  const announcementRef = useRef<HTMLDivElement>(null);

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
    <>
      <div
        ref={announcementRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcementRef.current ? '' : ''}
      </div>

      <div
        role="region"
        aria-label="Terminal output"
        className="flex-1 overflow-y-auto border border-border bg-raised p-4 text-sm font-mono text-text leading-relaxed"
      >
        <pre ref={outputRef} className="m-0 whitespace-pre-wrap break-words">
          {displayLines.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < displayLines.length - 1 ? '\n' : null}
            </React.Fragment>
          ))}
        </pre>
      </div>
    </>
  );
}
