import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge is only aware of the default Tailwind theme. Teach it the
 * custom type scale from tailwind.config.ts so that `text-h2` (font-size) and
 * `text-foreground` (colour) are not treated as conflicting utilities.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "label",
            "label-lg",
            "body-sm",
            "body",
            "copy",
            "copy-sm",
            "body-lg",
            "h4",
            "h3",
            "h2",
            "display",
            "display-xl",
            "numeral",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
