"use client";

import { forwardRef, ButtonHTMLAttributes, ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      asChild = false,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-primary text-white hover:bg-primary/90 active:bg-primary/80 shadow-sm hover:shadow-md",
      secondary:
        "bg-accent text-primary hover:bg-accent/90 active:bg-accent/80 shadow-sm hover:shadow-md",
      outline:
        "border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent",
      ghost:
        "text-primary hover:bg-section-bg active:bg-section-bg/80 bg-transparent",
      danger:
        "bg-red-500 text-white hover:bg-red-600 active:bg-red-700 shadow-sm hover:shadow-md",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm gap-1.5",
      md: "h-10 px-4 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2.5",
    };

    const buttonClassName = cn(baseStyles, variants[variant], sizes[size], className);

    // If asChild is true, we render the first child with the button styles
    if (asChild && children) {
      const child = children as React.ReactElement<{ className?: string; children?: ReactNode }>;
      if (child && typeof child === 'object' && 'props' in child) {
        return (
          <child.type
            {...child.props}
            className={cn(buttonClassName, child.props.className)}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              leftIcon
            )}
            {child.props.children}
            {!isLoading && rightIcon}
          </child.type>
        );
      }
    }

    return (
      <button
        ref={ref}
        className={buttonClassName}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
