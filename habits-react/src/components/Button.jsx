const variantClasses = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-line bg-surface text-ink hover:bg-canvas",
  success: "text-success hover:bg-canvas",
  muted: "text-muted hover:bg-canvas",
  danger: "text-danger hover:bg-canvas",
};

function Button(props) {
  const variant = props.variant || "primary";

  return (
    <button
      type={props.type || "button"}
      onClick={props.onClick}
      aria-pressed={props.pressed}
      className={`inline-flex cursor-pointer items-center justify-center rounded-control px-3 py-2 text-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${variantClasses[variant]}`}
    >
      {props.children}
    </button>
  );
}

export default Button;