import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  href?: string;
  target?: string;
  rel?: string;
}

export function Button({ children, variant = "primary", className, href, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-600 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]",
    secondary: "bg-secondary text-white hover:bg-purple-600 hover:shadow-[0_0_15px_rgba(139,92,246,0.5)]",
    outline: "border border-border bg-transparent text-foreground hover:border-primary/50 hover:bg-primary/10",
    ghost: "bg-transparent text-foreground hover:bg-white/5",
  };

  const classes = cn(
    baseStyles,
    "px-6 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-base",
    variants[variant],
    className
  );

  if (href) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { type, ...anchorProps } = props as any;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
