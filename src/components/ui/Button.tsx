// components/ui/Button.tsx
import * as React from "react";
import { Loader2 } from "lucide-react";

const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          // Variants
          variant === "default" &&
            "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-sm hover:from-primary-600 hover:to-primary-700 hover:shadow-md active:scale-[0.98]",
          variant === "destructive" &&
            "bg-gradient-to-r from-warning-500 to-warning-600 text-white shadow-sm hover:from-warning-600 hover:to-warning-700 hover:shadow-md active:scale-[0.98]",
          variant === "outline" &&
            "border-2 border-neutral-300 dark:border-neutral-700 bg-transparent text-foreground hover:bg-hover-overlay dark:hover:bg-neutral-800 hover:border-primary-500 dark:hover:border-primary-500",
          variant === "secondary" &&
            "bg-gradient-to-r from-secondary-500 to-secondary-600 text-white shadow-sm hover:from-secondary-600 hover:to-secondary-700 hover:shadow-md active:scale-[0.98]",
          variant === "ghost" &&
            "text-neutral-700 dark:text-neutral-300 hover:bg-hover-overlay dark:hover:bg-neutral-800 hover:text-foreground dark:hover:text-white",
          variant === "link" &&
            "text-primary-600 dark:text-primary-400 underline-offset-4 hover:underline",

          // Sizes
          size === "default" && "h-10 px-6 py-2 text-sm",
          size === "sm" && "h-8 px-4 py-1 text-xs",
          size === "lg" && "h-12 px-8 py-3 text-base font-semibold",
          size === "icon" && "h-10 w-10 p-0",
          size === "icon-sm" && "h-8 w-8 p-0",
          size === "icon-lg" && "h-12 w-12 p-0",

          // Loading state
          isLoading && "relative !text-transparent",
          className,
        )}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-current" />
          </div>
        )}

        {leftIcon && !isLoading && (
          <span
            className={cn(
              "mr-2",
              size === "sm" && "mr-1.5",
              size === "lg" && "mr-3",
            )}
          >
            {leftIcon}
          </span>
        )}

        {children}

        {rightIcon && !isLoading && (
          <span
            className={cn(
              "ml-2",
              size === "sm" && "ml-1.5",
              size === "lg" && "ml-3",
            )}
          >
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
