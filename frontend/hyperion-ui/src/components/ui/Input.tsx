type InputProps = {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  type?: 'text' | 'password' | 'number' | 'search';
  rows?: number;
  as?: 'input' | 'textarea';
};

export default function Input({
  id,
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  error = false,
  type = 'text',
  rows,
  as: As = 'input',
}: InputProps) {
  const borderColor = error ? 'border-error' : 'border-border';
  const focusRing = error ? 'focus:border-error focus:ring-2 focus:ring-error/20' : 'focus:border-accent focus:ring-2 focus:ring-accent/20';

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-medium text-muted select-none"
        >
          {label}
        </label>
      )}
      <As
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={`block w-full rounded border px-3 py-2 text-sm text-text bg-canvas placeholder-muted/60 ${borderColor} ${focusRing} disabled:opacity-50 disabled:pointer-events-none`}
        spellCheck={false}
      />
    </div>
  );
}
