import { Fragment, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { bookingLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./buttonStyles";

/** The site's one call to action: a pill on light or black, or a text link inside cards. */
export function BookCallLink({
  look = "dark",
  arrow = true,
  className,
}: {
  look?: "dark" | "lime" | "text";
  arrow?: boolean;
  className?: string;
}) {
  const isText = look === "text";
  return (
    <a
      {...bookingLink}
      className={cn(
        isText
          ? "group inline-flex items-center gap-2.5 self-start py-2 font-bold"
          : buttonStyles[look],
        className,
      )}
    >
      {isText ? (
        <span className="lime-underline pb-1">Book a Planning Call</span>
      ) : (
        "Book a Planning Call"
      )}
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={2.25}
          className="size-[1.1em] shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]"
        />
      )}
    </a>
  );
}

/** Flat concentric circles, the brand shape behind the hero and black sections. */
export function Circles({ dark = false, className }: { dark?: boolean; className?: string }) {
  const line = dark ? "var(--cream)" : "var(--ink)";
  return (
    <svg viewBox="0 0 620 620" fill="none" className={cn("absolute", className)}>
      <circle cx="310" cy="310" r="308" stroke={line} strokeOpacity=".1" />
      <circle cx="310" cy="310" r="238" stroke={line} strokeOpacity=".08" />
      <circle cx="310" cy="310" r="168" fill="var(--lime)" fillOpacity={dark ? 0.1 : 0.13} />
      <circle
        cx="310"
        cy="310"
        r="168"
        stroke={dark ? "var(--lime)" : "#7fb30f"}
        strokeOpacity={dark ? 0.25 : 0.28}
      />
      <circle cx="310" cy="310" r="98" stroke={line} strokeOpacity=".07" />
    </svg>
  );
}

/** The dot grid and circles behind black sections; `flip` mirrors them. */
export function InkShapes({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div
        className={cn(
          "dot-grid absolute top-5 h-30 w-[9.5rem] text-cream/20 lg:top-10 lg:h-[10.75rem] lg:w-60",
          flip
            ? "right-2.5 [mask-image:linear-gradient(to_bottom_left,black_30%,transparent_92%)] lg:right-[4vw]"
            : "left-2.5 [mask-image:linear-gradient(to_bottom_right,black_30%,transparent_92%)] lg:left-[4vw]",
        )}
      />
      <Circles
        dark
        className={cn(
          "-bottom-65 size-105 md:-bottom-90 md:size-155",
          flip ? "-left-50 md:-left-60" : "-right-50 md:-right-60",
        )}
      />
    </div>
  );
}

const tones = {
  cream: "",
  white: "border-y border-line bg-white",
  ink: "surface-dark overflow-hidden bg-ink text-cream",
};

/** A numbered page section, labelled by the SectionTitle inside it (give both the same `id`). */
export function Section({
  id,
  index,
  label,
  tone = "cream",
  flipShapes = false,
  children,
}: {
  id: string;
  index: string;
  label: string;
  tone?: keyof typeof tones;
  flipShapes?: boolean;
  children: ReactNode;
}) {
  const dark = tone === "ink";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("section-pad relative", tones[tone])}
    >
      {dark && <InkShapes flip={flipShapes} />}
      <div className="container-site relative">
        <p className={cn("eyebrow flex items-center gap-3.5", dark ? "text-lime" : "text-muted")}>
          <span className={cn("font-display font-extrabold", !dark && "text-ink")}>{index}</span>
          {label}
          <span aria-hidden className={cn("h-px flex-1", dark ? "bg-line-dark" : "bg-ink/15")} />
        </p>
        {children}
      </div>
    </section>
  );
}

/** Heading text that breaks between its phrases, and inside one only when it cannot fit. */
export function Phrases({ of: phrases }: { of: string[] }) {
  return phrases.map((phrase, i) => (
    <Fragment key={phrase}>
      {i > 0 && " "}
      <span className="inline-block">{phrase}</span>
    </Fragment>
  ));
}

/** Section heading with an optional intro: below it, or beside it from desktop up (`split`). */
export function SectionTitle({
  id,
  intro,
  split = false,
  className,
  children,
}: {
  id: string;
  intro?: ReactNode;
  split?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(split && "lg:grid lg:grid-cols-12 lg:gap-x-6", className)}>
      <h2 id={`${id}-title`} className={cn("type-section", split && "lg:col-span-7")}>
        {children}
      </h2>
      {intro && (
        <p
          className={cn(
            "type-body mt-5 text-muted",
            split ? "lg:col-span-5 lg:mt-1.5" : "max-w-[40rem]",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
