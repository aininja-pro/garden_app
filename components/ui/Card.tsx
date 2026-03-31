import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ hover, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={[
        "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)]",
        "p-5",
        hover &&
          "transition-shadow duration-150 hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["mb-3", className].join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = "", children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={[
        "font-heading text-lg font-semibold text-[var(--color-text)] leading-snug",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ className = "", children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={["text-sm text-[var(--color-text-muted)]", className].join(" ")} {...props}>
      {children}
    </p>
  );
}

export function CardFooter({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["mt-4 flex items-center gap-3", className].join(" ")} {...props}>
      {children}
    </div>
  );
}
