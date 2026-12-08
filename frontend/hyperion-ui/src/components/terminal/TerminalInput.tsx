import React, { useCallback, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type TerminalInputProps = {
  onSubmit: (command: string) => void;
  onClear: () => void;
  disabled: boolean;
  placeholder: string;
};

const MAX_INPUT_LENGTH = 300;
const MAX_HISTORY = 30;

export default function TerminalInput({
  onSubmit,
  onClear,
  disabled,
  placeholder,
}: TerminalInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draft, setDraft] = useState('');

  const addToHistory = useCallback((command: string) => {
    setHistory((prev) => {
      const updated = [command, ...prev].filter((c, i, arr) => arr.indexOf(c) === i);
      return updated.slice(0, MAX_HISTORY);
    });
    setHistoryIndex(-1);
    setDraft('');
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        const trimmed = value.trim();
        if (trimmed) {
          addToHistory(trimmed);
          onSubmit(trimmed);
        }
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (history.length === 0) return;
        if (historyIndex === -1) {
          setDraft(value);
          setHistoryIndex(history.length - 1);
        } else if (historyIndex > 0) {
          setHistoryIndex(historyIndex - 1);
        }
        setValue(history[historyIndex > 0 ? historyIndex - 1 : historyIndex]);
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (historyIndex === -1) return;
        if (historyIndex < history.length - 1) {
          setHistoryIndex(historyIndex + 1);
          setValue(history[historyIndex + 1]);
        } else {
          setHistoryIndex(-1);
          setValue(draft);
        }
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
        event.preventDefault();
        onClear();
        return;
      }
    },
    [value, history, historyIndex, draft, addToHistory, onSubmit, onClear]
  );

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue(event.currentTarget.value);
      setHistoryIndex(-1);
      setDraft('');
    },
    []
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      const trimmed = value.trim();
      if (trimmed) {
        addToHistory(trimmed);
        onSubmit(trimmed);
      }
    },
    [value, addToHistory, onSubmit]
  );

  const maxLengthReached = value.length >= MAX_INPUT_LENGTH;

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 text-xs font-medium text-muted-foreground mt-1.5 select-none">
          &gt;
        </span>
        <Input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={MAX_INPUT_LENGTH}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 rounded-none border-l-0 border-r-0 border-t-0 border-b border-border bg-transparent px-0 py-2 text-sm placeholder:text-muted-foreground/50 focus-visible:ring-0 disabled:opacity-50 disabled:pointer-events-none"
        />
        <Button
          type="submit"
          variant="default"
          size="sm"
          disabled={disabled || !value.trim() || maxLengthReached}
        >
          Run
        </Button>
      </div>

      {maxLengthReached && (
        <p className="text-xs text-warning-foreground">
          Input limit reached ({MAX_INPUT_LENGTH} characters).
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          History: {history.length}/{MAX_HISTORY} &nbsp;|&nbsp;
          Arrow&Up;/&ArrowDown; recall &nbsp;|&nbsp; Ctrl/Cmd+L clear
        </span>
      </div>
    </form>
  );
}
