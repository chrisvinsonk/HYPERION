import React, { useCallback, useRef, useState } from 'react';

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

      // Ctrl/Cmd + L clears output when input is focused.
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-3">
        <label
          htmlFor="terminal-input"
          className="flex-shrink-0 text-xs font-medium text-muted select-none"
        >
          &gt;
        </label>
        <input
          id="terminal-input"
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
          className={`flex-1 rounded border border-border bg-canvas px-3 py-2 text-sm text-text placeholder-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-50 disabled:pointer-events-none`}
        />
        <button
          type="submit"
          disabled={disabled || !value.trim() || maxLengthReached}
          className="rounded border border-border-strong bg-raised px-4 py-2 text-xs font-medium text-text hover:bg-raised/80 disabled:opacity-50 disabled:pointer-events-none"
        >
          Run
        </button>
      </div>

      {maxLengthReached && (
        <p className="text-xs text-warning">
          Input limit reached ({MAX_INPUT_LENGTH} characters).
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          History: {history.length}/{MAX_HISTORY} &nbsp;|&nbsp;
          Arrow&Up;/&ArrowDown; recall &nbsp;|&nbsp; Ctrl/Cmd+L clear
        </span>
      </div>
    </form>
  );
}
