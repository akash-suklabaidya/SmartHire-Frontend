"use client";

import { useId, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
}

export function Textarea({
  className,
  error,
  hint,
  id,
  label,
  rows = 5,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={textareaId}
        className="block text-[13px] font-medium text-ink"
      >
        {label}
      </label>

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={cn(
          "w-full rounded-lg border bg-surface px-3.5 py-2.5 text-[16px] leading-relaxed text-ink lg:text-[14px]",
          "placeholder:text-ink-subtle transition-colors resize-y",
          "focus:outline-none focus:ring-3",
          error
            ? "border-error focus:border-error focus:ring-error/15"
            : "border-border focus:border-brand focus:ring-brand/15",
          "disabled:cursor-not-allowed disabled:bg-canvas disabled:opacity-70",
          className,
        )}
        {...props}
      />

      {error ? (
        <p className="text-[12px] font-medium text-error">{error}</p>
      ) : hint ? (
        <p className="text-[12px] text-ink-subtle">{hint}</p>
      ) : null}
    </div>
  );
}
