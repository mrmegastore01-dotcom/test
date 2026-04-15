import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "sale" | "new" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "outline",
  className,
}: BadgeProps) {
  const variants = {
    primary: "bg-primary text-on-primary",
    secondary: "bg-secondary text-on-secondary",
    sale: "bg-error text-on-error",
    new: "bg-secondary-container text-on-secondary-container",
    outline:
      "border border-outline-variant/30 text-on-surface/60",
  };

  return (
    <span
      className={cn(
        "inline-block text-[9px] font-label uppercase tracking-[0.2em] px-2.5 py-1 rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
