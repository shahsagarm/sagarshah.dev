import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The custom @theme names from globals.css. Unnamed, tailwind-merge reads
// text-hero as a text colour and shadow-float as a shadow colour, and drops
// the size when a real colour class follows it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ["hero"], tracking: ["display"], shadow: ["float", "shield"] },
  },
});

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
