import { cn } from "@/types/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "text" | "circle" | "rectangle";
  animated?: boolean;
}

export function Skeleton({
  className,
  variant = "default",
  animated = true,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-neutral-200 dark:bg-neutral-800",
        animated && "animate-pulse",
        variant === "default" && "rounded-lg",
        variant === "text" && "rounded",
        variant === "circle" && "rounded-full",
        variant === "rectangle" && "rounded-none",
        className,
      )}
      {...props}
    />
  );
}
