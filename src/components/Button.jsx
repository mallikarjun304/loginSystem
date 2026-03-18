export default function Button({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  ...props
}) {
  const selectedStyle = disabled ? "button button--disabled" : `button button--${variant}`;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${selectedStyle} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
