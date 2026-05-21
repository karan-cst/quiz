export default function FormInput({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  autoComplete,
  maxLength,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-ink-muted tracking-wide uppercase">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none">
            <Icon size={15} />
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          maxLength={maxLength}
          className={`
            w-full bg-surface border rounded-xl py-3 text-sm text-ink-primary
            placeholder:text-ink-muted/50 transition-all duration-150 outline-none
            focus:ring-2 focus:ring-brand/30 focus:border-brand
            ${Icon ? "pl-10 pr-4" : "px-4"}
            ${error
              ? "border-danger/60 bg-danger-light/20 focus:ring-danger/20 focus:border-danger"
              : "border-surface-muted hover:border-ink-muted/50"
            }
          `}
        />
      </div>
      {error && (
        <p className="text-xs text-danger-text flex items-center gap-1 animate-fade-in">
          <span className="w-1 h-1 rounded-full bg-danger-text flex-shrink-0 mt-px" />
          {error}
        </p>
      )}
    </div>
  );
}
