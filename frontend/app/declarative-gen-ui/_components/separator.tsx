"use client";
// ADDED: renderers.tsx imports ../_components/*, which the page and its Code tab never show (FINDINGS: Dynamic Schema A2UI).

/**
 * ShadCN-flavoured Separator primitive — uses the (already-installed)
 * `@radix-ui/react-separator` accessibility primitive.
 */
import React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";

export function Separator({
  className = "",
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      decorative={decorative}
      orientation={orientation}
      className={`shrink-0 bg-[var(--border)] ${
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px"
      } ${className}`}
      {...props}
    />
  );
}
