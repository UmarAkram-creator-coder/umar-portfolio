import { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
  children: ReactNode;
};

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  if (variant === "secondary") {
    return (
      <a
        className={`group inline-flex items-center gap-3 text-base md:text-lg font-bold uppercase tracking-wide border-b-2 border-strong pb-1 transition-[color,border-color,transform] duration-200 hover:border-accent hover:text-primary-hover active:scale-[0.98] ${className}`}
        {...props}
      >
        {children}
        <span aria-hidden="true" className="transition-transform duration-200 pointer-fine:group-hover:translate-x-1">
          &rarr;
        </span>
      </a>
    );
  }

  return (
    <a
      className={`group inline-flex items-center gap-3 bg-accent-fill text-on-accent px-7 py-4 text-sm font-bold uppercase tracking-wide transition-[transform,opacity] duration-[350ms] pointer-fine:hover:-translate-y-0.5 pointer-fine:hover:opacity-90 active:scale-[0.99] active:translate-y-px ${className}`}
      {...props}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-[350ms] pointer-fine:group-hover:translate-x-[6px]">
        &rarr;
      </span>
    </a>
  );
}
