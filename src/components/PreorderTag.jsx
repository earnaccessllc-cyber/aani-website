import React from "react";
import { SHIP_DATE } from "@/lib/collectionData";

export default function PreorderTag({ className = "", showDate = false }) {
  return (
    <span className={`inline-block bg-background border border-border px-2 py-1 font-sans text-[10px] tracking-widest uppercase text-foreground ${className}`}>
      Preorder{showDate ? ` · Ships ${SHIP_DATE}` : ""}
    </span>
  );
}
