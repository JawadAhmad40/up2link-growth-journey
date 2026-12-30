import { ArrowDown, ArrowRight } from "lucide-react";
import { reveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { BrandWordmark } from "./BrandWordmark";

/** The four steps of the funnel, each narrower than the last, with what Up2Linked does there. */
const stages = [
  {
    outcome: "Target prospects",
    role: "Omnichannel engagement",
    text: "Upwork, LinkedIn, email and ads, chosen by fit, to reach buyers at the right time.",
    className: "bg-cream",
  },
  {
    outcome: "Qualified replies",
    role: "Activation",
    text: "Right offer, right market, real decision-makers.",
    className: "w-[97%] bg-lime-wash sm:w-[93%]",
  },
  {
    outcome: "Client conversations",
    role: "Conversion",
    text: "Replies handled, follow-ups done, conversations booked.",
    className: "w-[94%] border-lime-line bg-lime-soft sm:w-[86%]",
  },
  {
    outcome: "Closed deals",
    role: "Deal closure",
    text: "We track your calls, find the gap, and help you improve.",
    className: "w-[91%] border-ink bg-ink text-cream sm:w-[79%]",
  },
];

/** What the weekly report covers. Plain bars instead of figures: the brief rules out made-up ones. */
const report = [
  { label: "Sent", bar: "w-full bg-cream/20" },
  { label: "Replies", bar: "w-3/5 bg-cream/35" },
  { label: "Positive replies", bar: "w-2/5 bg-cream/60" },
  { label: "Calls booked", bar: "w-1/4 bg-lime" },
  { label: "Next step" },
];

const yourPart = [
  { action: "Take the calls", text: "we book for you" },
  { action: "Follow up fast", text: "while interest is warm" },
  { action: "Close the deals", text: "— you know your offer best" },
];

const boxTitle = "flex items-center gap-2.5 font-display text-[1.1875rem] tracking-[-0.02em]";

export function PipelineSection() {
  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-title"
      className="container-site relative mt-[clamp(2.25rem,6.5vh,4.5rem)]"
    >
      <div className="rise rounded-3xl border bg-white px-5 pb-8 pt-6 shadow-[0_32px_56px_-40px_rgb(17_19_16/0.25)] [--d:300ms] md:px-10 md:pb-10 md:pt-7 lg:px-13">
        <div className="flex items-center justify-between gap-3 border-b pb-5">
          <span aria-hidden className="text-[1.1875rem]">
            <BrandWordmark />
          </span>
          <p className="flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            <span aria-hidden className="size-1.75 rounded-full bg-lime ring-1 ring-ink/25" />
            Every month
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[42.5rem] text-center md:mt-10">
          <h2 id="pipeline-title" className="type-section">
            How your pipeline will look with{" "}
            <span className="whitespace-nowrap">
              Up<span className="text-lime-deep">2</span>Linked
            </span>
          </h2>
          <p className="type-body mt-4 text-balance text-muted">
            Focus on scaling your business while we bring you qualified client conversations. We
            take care of the full journey. Your part is simple: take the calls and close.
          </p>
        </div>

        <div className="mx-auto mt-9 grid max-w-[40rem] gap-8 md:mt-11 lg:max-w-none lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <ol className="relative flex flex-col gap-7.5 self-center">
            <span aria-hidden className="dash-y absolute inset-y-4 left-1/2 w-px text-ink/30" />
            {stages.map((stage, i) => (
              <li
                key={stage.outcome}
                {...reveal(i)}
                className={cn(
                  "relative mx-auto flex w-full items-center gap-3.5 rounded-2xl border px-4.5 py-4 sm:gap-4.5 sm:px-6",
                  stage.className,
                )}
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="arrow-step absolute -top-6.5 left-1/2 -translate-x-1/2 bg-white px-1.5 py-0.5 text-lime-deep"
                  >
                    <ArrowDown className="size-4.5" strokeWidth={2.5} />
                  </span>
                )}
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border font-display text-xs font-extrabold tracking-[0.04em] sm:size-10 sm:text-[0.8125rem]",
                    i === 3 ? "border-lime bg-lime text-ink" : "border-ink/20 bg-white",
                  )}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-tight tracking-[-0.02em] sm:text-xl">
                    {stage.outcome}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm leading-[1.45]",
                      i === 3 ? "text-muted-dark" : "text-muted",
                    )}
                  >
                    <strong className={cn("font-semibold", i === 3 ? "text-cream" : "text-ink")}>
                      {stage.role}.
                    </strong>{" "}
                    {stage.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-4">
            <div
              {...reveal(1)}
              className="surface-dark flex-1 rounded-[1.125rem] bg-ink p-5.5 pb-3 text-cream sm:px-7 sm:pt-6"
            >
              <h3 className={boxTitle}>
                <span aria-hidden className="size-2 bg-lime" />
                Weekly report
              </h3>
              <ul className="mt-3 divide-y divide-line-dark text-[0.9375rem] leading-snug">
                {report.map((row) => (
                  <li
                    key={row.label}
                    className="grid grid-cols-[8rem_1fr] items-center gap-4 py-3 font-semibold sm:grid-cols-[9rem_1fr]"
                  >
                    {row.label}
                    {row.bar ? (
                      <span aria-hidden className={cn("h-1.5 rounded-full", row.bar)} />
                    ) : (
                      <ArrowRight aria-hidden strokeWidth={2.5} className="size-4 text-lime" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div
              {...reveal(2)}
              className="rounded-[1.125rem] border bg-cream p-5.5 pb-3 sm:px-7 sm:pt-6"
            >
              <h3 className={boxTitle}>
                <span aria-hidden className="size-2 bg-ink" />
                Your part
              </h3>
              <ul className="mt-2.5 divide-y divide-line text-[0.9375rem] leading-snug text-muted">
                {yourPart.map((item) => (
                  <li key={item.action} className="flex gap-3 py-2.5">
                    <ArrowRight
                      aria-hidden
                      strokeWidth={2.5}
                      className="mt-0.5 size-4 shrink-0 text-lime-deep"
                    />
                    <span className="text-balance">
                      <strong className="font-semibold text-ink">{item.action}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-[40rem] text-balance border-t pt-5 text-center text-sm leading-relaxed text-muted md:mt-10">
          Exact numbers depend on your offer, market and deal size.{" "}
          <strong className="block font-semibold text-ink">
            We agree your target in writing before we start.
          </strong>
        </p>
      </div>
    </section>
  );
}
