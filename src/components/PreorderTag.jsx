import React from "react";

export default function PreorderTag({ className = "" }) {
  return (
    <span className={`inline-block bg-background border border-border px-2 py-1 font-sans text-[10px] tracking-widest uppercase text-foreground ${className}`}>
      Preorder
    </span>
  );
}
