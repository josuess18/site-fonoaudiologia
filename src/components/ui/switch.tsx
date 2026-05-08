"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, checked, onChange, label, ...props }, ref) => {
    return (
      <label className={cn("inline-flex cursor-pointer items-center gap-2", className)}>
        <span className="relative inline-block h-6 w-11">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            checked={checked}
            onChange={onChange}
            {...props}
          />
          <span className="absolute inset-0 rounded-full bg-input transition-colors peer-checked:bg-primary peer-disabled:opacity-50" />
          <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
        </span>
        {label ? <span className="text-sm">{label}</span> : null}
      </label>
    );
  },
);
Switch.displayName = "Switch";
