import { HTMLAttributes } from "react";

type BadgeVariant = "default" | "primary" | "secondary" | "accent" | "success" | "warning" | "muted";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:    "bg-[var(--color-surface-raised)] text-[var(--color-text)]",
  primary:    "bg-[var(--color-primary)] text-white",
  secondary:  "bg-[var(--color-secondary)] text-white",
  accent:     "bg-[var(--color-accent)] text-white",
  success:    "bg-emerald-100 text-emerald-800",
  warning:    "bg-amber-100 text-amber-800",
  muted:      "bg-transparent border border-[var(--color-border)] text-[var(--color-text-muted)]",
};

export function Badge({ variant = "default", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
