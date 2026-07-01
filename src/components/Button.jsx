import clsx from "clsx";

const Button = ({
  id,
  title,
  href,
  type = "button",
  rightIcon,
  leftIcon,
  containerClass,
  variant = "primary",
  onClick,
}) => {
  const variants = {
    primary:
      "bg-ink-900 text-paper-50 hover:bg-teal-600 border border-ink-900/0",
    ghost:
      "bg-transparent text-ink-900 border border-ink-500/25 hover:border-teal-500 hover:text-teal-600",
    dark:
      "bg-paper-50 text-ink-900 border border-ink-500/15 hover:border-teal-500/70",
    hero:
      "bg-paper-50 text-ink-900 hover:bg-teal-500 hover:text-paper-50 border border-transparent",
    "hero-ghost":
      "bg-transparent text-paper-50 border border-paper-50/40 hover:border-teal-400 hover:text-teal-300",
    nav:
      "bg-ink-900 text-paper-50 hover:bg-teal-600 border border-transparent",
    "nav-ghost":
      "bg-transparent text-paper-50 border border-paper-50/40 hover:bg-paper-50 hover:text-ink-900",
  };

  const classes = clsx(
    "group relative z-10 inline-flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full px-7 py-3 transition-all duration-500",
    variants[variant],
    containerClass
  );

  const content = (
    <>
      {leftIcon}
      <span className="relative inline-flex overflow-hidden font-mono text-[11px] uppercase tracking-[0.18em]">
        <span className="translate-y-0 transition duration-500 group-hover:translate-y-[-160%]">
          {title}
        </span>
        <span className="absolute translate-y-[160%] transition duration-500 group-hover:translate-y-0">
          {title}
        </span>
      </span>
      {rightIcon}
    </>
  );

  if (href) {
    return (
      <a id={id} href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button id={id} type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export default Button;