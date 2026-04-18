export default function PixelButton({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  type = 'button',
  className = '',
}) {
  const variantClass =
    variant === 'secondary'
      ? 'pixel-btn-secondary'
      : variant === 'ghost'
        ? 'pixel-btn-ghost'
        : '';
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`pixel-btn ${variantClass} ${disabled ? 'pixel-btn-disabled' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
