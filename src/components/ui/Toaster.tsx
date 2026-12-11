"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      closeButton
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-start gap-3 rounded-xl border border-border bg-surface p-4 text-[13px] text-ink shadow-[0_14px_32px_-16px_rgba(23,38,64,0.2)] font-sans",
          title: "font-semibold text-ink",
          description: "mt-0.5 text-[12px] text-ink-muted",
          closeButton:
            "ml-auto rounded-md p-1 text-ink-subtle transition-colors hover:bg-canvas hover:text-ink",
          success: "border-success/30 [&>div[data-icon]]:text-success",
          error: "border-error/30 [&>div[data-icon]]:text-error",
          warning: "border-warning/30 [&>div[data-icon]]:text-warning",
          info: "border-brand/25 [&>div[data-icon]]:text-brand",
          actionButton:
            "rounded-lg bg-brand px-2.5 py-1 text-[12px] font-medium text-surface hover:bg-brand-dark",
          cancelButton:
            "rounded-lg bg-brand-tint px-2.5 py-1 text-[12px] font-medium text-brand",
        },
      }}
    />
  );
}
