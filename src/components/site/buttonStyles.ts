import { cn } from "@/lib/utils";

const pill =
  "group inline-flex h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 font-bold tracking-[-0.01em] transition-[translate,background-color] duration-200 hover:-translate-y-px active:translate-y-0";

export const buttonStyles = {
  /** On cream and white. */
  dark: cn(pill, "bg-ink text-cream hover:bg-[#23261f]"),
  /** On black. */
  lime: cn(pill, "bg-lime text-ink hover:bg-[#a9d61f]"),
};
