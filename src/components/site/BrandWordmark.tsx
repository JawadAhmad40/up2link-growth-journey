import { cn } from "@/lib/utils";

/**
 * The logo: lowercase "up2linked" in Manrope ExtraBold, with the "2" and a small square dot in
 * lime. Deep lime on light backgrounds, bright lime on black (`dark`). In running text the name
 * is always written "Up2Linked".
 */
export function BrandWordmark({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.04em]",
        dark ? "text-cream" : "text-ink",
        className,
      )}
    >
      <span className="sr-only">Up2Linked</span>
      <span aria-hidden>
        up<span className={dark ? "text-lime" : "text-lime-deep"}>2</span>linked
        <span
          className={cn(
            "ml-[0.09em] inline-block size-[0.21em]",
            dark ? "bg-lime" : "bg-lime-deep",
          )}
        />
      </span>
    </span>
  );
}
