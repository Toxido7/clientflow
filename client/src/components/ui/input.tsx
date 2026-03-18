import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-2xl border border-slate-200 bg-white/95 px-4 py-2 text-sm text-slate-700 outline-none ring-offset-white placeholder:text-slate-400 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-200 focus-visible:border-blue-200 focus-visible:ring-4 focus-visible:ring-blue-100",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
