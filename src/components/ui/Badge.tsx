import * as React from "react";

// Inline cn function
const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
  size?: "default" | "sm" | "lg";
  rounded?: "default" | "full";
  icon?: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      rounded = "default",
      icon,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors",
          // Variants
          variant === "default" &&
            "bg-linear-to-r from-primary-500 to-primary-600 text-white",
          variant === "secondary" &&
            "bg-linear-to-r from-secondary-500 to-secondary-600 text-white",
          variant === "destructive" &&
            "bg-linear-to-r from-red-500 to-red-600 text-white",
          variant === "outline" &&
            "border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 bg-transparent",

          // Sizes
          size === "default" && "px-3 py-1 text-xs",
          size === "sm" && "px-2 py-0.5 text-[10px]",
          size === "lg" && "px-4 py-1.5 text-sm",

          // Rounded
          rounded === "default" && "rounded-lg",
          rounded === "full" && "rounded-full",

          className,
        )}
        {...props}
      >
        {icon && (
          <span
            className={cn(
              "mr-1.5",
              size === "sm" && "mr-1",
              size === "lg" && "mr-2",
            )}
          >
            {icon}
          </span>
        )}
        {children}
      </div>
    );
  },
);

Badge.displayName = "Badge";

export default Badge;
