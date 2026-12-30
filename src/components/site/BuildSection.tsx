import type { ReactNode } from "react";
import { reveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { Phrases, Section, SectionTitle } from "./PageBlocks";

/** The six parts of the system. Each small drawing shows the line of copy it sits with. */
export function BuildSection() {
  return (
    <Section id="build" index="03" label="What we build">
      <SectionTitle
        id="build"
        split
        className="mt-7"
        intro="We diagnose first, then build what fits. Most sellers push one channel. We choose channels by your revenue, budget and buyer."
      >
        <Phrases of={["One system.", "Built for your buyer."]} />
      </SectionTitle>

      <ul className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-6">
        <Tile
          i={0}
          index="01"
          title="Offer & positioning"
          text="A clear promise buyers understand in seconds."
          className="min-h-72 overflow-hidden border-ink bg-ink text-cream md:col-span-2 lg:col-span-3"
          dark
        >
          <Rings />
        </Tile>
        <Tile
          i={1}
          index="02"
          title="Target market & list"
          text="Real decision-makers, not random leads."
          className="lg:col-span-3"
        >
          <Crowd />
        </Tile>
        <Tile
          i={0}
          index="03"
          title="Outreach system"
          text="Upwork, LinkedIn and email first; ads only after your offer shows signal."
          className="lg:col-span-2"
        >
          <Channels />
        </Tile>
        <Tile
          i={1}
          index="04"
          title="Reply & booking"
          text="Follow-ups handled, qualified conversations on your calendar."
          className="lg:col-span-2"
        >
          <Week />
        </Tile>
        <Tile
          i={2}
          index="05"
          title="Closing support"
          text="We track your calls, find the gap, and help you improve. A closer is available at extra cost."
          className="lg:col-span-2"
        >
          <Gap />
        </Tile>
        <li
          {...reveal()}
          className="rounded-[1.375rem] border border-lime-line bg-lime-wash p-7 md:col-span-2 md:grid md:grid-cols-12 md:gap-6 md:p-8 lg:col-span-6"
        >
          <div className="md:col-span-4">
            <TileIndex>06</TileIndex>
            <h3 className="type-card mt-8 md:mt-10">Weekly reporting</h3>
          </div>
          <div className="mt-5 grid gap-5 font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] sm:grid-cols-2 md:col-span-8 md:mt-0 md:self-end md:text-lg">
            <p className="border-t border-ink/20 pt-4">
              Sent, replies, positive replies, calls booked, next step.
            </p>
            <p className="border-t border-ink/20 pt-4">You own your accounts, lists and data.</p>
          </div>
        </li>
      </ul>
    </Section>
  );
}

function TileIndex({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "font-display text-[0.8125rem] font-extrabold tracking-[0.06em]",
        dark ? "text-lime" : "text-lime-ink",
      )}
    >
      {children}
    </span>
  );
}

function Tile({
  i,
  index,
  title,
  text,
  className,
  dark = false,
  children,
}: {
  i: number;
  index: string;
  title: string;
  text: string;
  className?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <li
      {...reveal(i)}
      className={cn(
        "relative flex flex-col rounded-[1.375rem] border p-7 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 md:p-7.5",
        !dark && "bg-white hover:border-ink/25",
        className,
      )}
    >
      <TileIndex dark={dark}>{index}</TileIndex>
      <div aria-hidden className={cn(!dark && "my-7 flex h-24 items-center")}>
        {children}
      </div>
      <h3 className={cn("type-card", dark && "mt-auto")}>{title}</h3>
      <p
        className={cn("mt-2 max-w-[30rem] leading-[1.6]", dark ? "text-muted-dark" : "text-muted")}
      >
        {text}
      </p>
    </li>
  );
}

/** Rings closing in on one point: a clear promise. */
function Rings() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      className="absolute -right-14 -top-10 size-60 text-cream md:-right-17 md:size-70"
    >
      <circle cx="140" cy="140" r="138" stroke="currentColor" strokeOpacity=".14" />
      <circle cx="140" cy="140" r="102" stroke="currentColor" strokeOpacity=".2" />
      <circle cx="140" cy="140" r="66" stroke="currentColor" strokeOpacity=".32" />
      <circle cx="140" cy="140" r="28" fill="var(--lime)" />
    </svg>
  );
}

/** A crowd of dots with the few right people picked out. Shows as many whole columns as fit. */
function Crowd() {
  const picked = new Set([14, 24, 39, 53, 70]);
  return (
    <div className="grid h-24 w-[round(down,100%,1.5rem)] auto-cols-[1.5rem] grid-flow-col grid-rows-4 items-center overflow-clip">
      {Array.from({ length: 80 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "ml-1 size-2 rounded-full",
            picked.has(i) ? "scale-175 bg-lime ring-[0.6px] ring-ink" : "bg-ink/15",
          )}
        />
      ))}
    </div>
  );
}

/** Three channels from the start; ads join later. */
function Channels() {
  return (
    <div className="w-full space-y-2.5 text-xs font-semibold">
      {["Upwork", "LinkedIn", "Email"].map((channel) => (
        <div key={channel} className="flex items-center gap-3">
          <span className="w-14">{channel}</span>
          <span className="h-1.5 flex-1 rounded-full bg-ink" />
        </div>
      ))}
      <div className="flex items-center gap-3">
        <span className="w-14 text-muted">Ads</span>
        <span className="relative h-1.5 flex-1">
          <span className="absolute left-1/2 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-lime ring-1 ring-ink" />
          <span className="dash-x absolute left-[calc(50%+1rem)] right-0 top-1/2 h-px text-ink/60" />
        </span>
      </div>
    </div>
  );
}

/** A working week with two calls booked. */
function Week() {
  const booked = new Set([6, 13]);
  return (
    <div className="grid w-full grid-cols-5 gap-1.5 text-center text-[0.6875rem] font-semibold leading-4 text-muted">
      {["M", "T", "W", "T", "F"].map((day, i) => (
        <span key={i}>{day}</span>
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-5 rounded-md border",
            booked.has(i) ? "border-ink bg-lime" : "bg-cream/70",
          )}
        />
      ))}
    </div>
  );
}

/** A line of calls with the missing piece filled in. */
function Gap() {
  return (
    <svg viewBox="0 0 300 96" fill="none" className="h-auto max-h-full w-full">
      <path
        d="M2 86C44 84 78 74 114 60M186 34C222 20 258 10 298 8"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M114 60L186 34" stroke="var(--lime)" strokeWidth="9" strokeLinecap="round" />
      <circle cx="114" cy="60" r="5.5" fill="white" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="186" cy="34" r="5.5" fill="white" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
