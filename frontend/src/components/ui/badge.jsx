import React from "react";
import { cn } from "../../lib/utils";

export function Badge({ className, variant = "default", ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          "border-transparent bg-primary text-primary-foreground":
            variant === "default",
          "bg-secondary text-secondary-foreground":
            variant === "secondary",
          "bg-destructive text-destructive-foreground":
            variant === "destructive",
          "bg-outline text-foreground": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
