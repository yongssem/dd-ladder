export default function PixelInput({
  value,
  onChange,
  placeholder,
  type = 'text',
  maxLength,
  className = '',
  ariaLabel,
}) {
  if (type === 'textarea') {
    return (
      <textarea
        className={`pixel-input ${className}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-label={ariaLabel}
        rows={3}
      />
    );
  }
  return (
    <input
      type={type}
      className={`pixel-input ${className}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      aria-label={ariaLabel}
    />
  );
}
