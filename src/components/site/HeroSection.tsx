import type { CSSProperties } from "react";
import { BookCallLink, Circles } from "./PageBlocks";
import { PipelineSection } from "./PipelineSection";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const proof = ["Written output target", "Weekly reporting", "You own accounts & data"];

/** Cream hero with the pipeline card directly below it, sharing one background. */
export function HeroSection() {
  return (
    <div id="top" className="relative overflow-hidden pb-6 md:pb-10">
      <HeroBackground />

      <section
        aria-labelledby="hero-title"
        className="container-site relative pt-[clamp(2.625rem,8vh,6rem)] text-center"
      >
        <p className="rise eyebrow flex items-center justify-center gap-3.5 text-muted">
          <span aria-hidden className="hidden h-px w-11 bg-ink/35 md:block" />
          GTM partner for B2B growth
          <span aria-hidden className="hidden h-px w-11 bg-ink/35 md:block" />
        </p>
        <h1
          id="hero-title"
          className="rise type-hero mx-auto mt-[clamp(1rem,2.6vh,1.75rem)] max-w-[56.25rem]"
          style={delay(60)}
        >
          We bring you qualified client conversations that turn into{" "}
          <span className="whitespace-nowrap">
            <span className="money">money</span>.
          </span>
        </h1>
        <p
          className="rise mx-auto mt-[clamp(1.125rem,2.6vh,1.625rem)] max-w-[40rem] text-balance text-[1.0625rem] leading-normal text-muted md:text-xl md:leading-normal"
          style={delay(120)}
        >
          <strong className="font-semibold text-ink">
            Done-for-you GTM system for agencies and B2B companies, every month.
          </strong>{" "}
          Right offer, right market, right channels — Upwork, LinkedIn, email and ads, chosen by
          fit.
        </p>
        <div
          className="rise mt-[clamp(1.5rem,3.2vh,2.125rem)] flex flex-col items-center gap-x-8 gap-y-3 md:flex-row md:justify-center"
          style={delay(180)}
        >
          <BookCallLink className="w-full md:w-auto" />
          <a href="/#process" className="lime-underline px-0.5 py-3 font-bold">
            See How It Works
          </a>
        </div>
        <ul
          className="rise mx-auto mt-[clamp(1.5rem,3.4vh,2.375rem)] flex max-w-[53.75rem] flex-wrap items-center justify-center gap-x-4.5 gap-y-1.5 border-t pt-4 text-sm font-semibold md:gap-x-3.5"
          style={delay(240)}
        >
          {proof.map((item, i) => (
            <li key={item} className="flex items-center gap-3.5">
              {i > 0 && <span aria-hidden className="hidden size-1.25 bg-lime md:block" />}
              {item}
            </li>
          ))}
        </ul>
      </section>

      <PipelineSection />
    </div>
  );
}

/** Circles, a dot grid and faint column rules that line up with the content's edges. */
function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="container-site absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent_96%)]">
        <div className="h-full border-r border-ink/5 bg-clip-padding bg-[linear-gradient(to_right,rgb(17_19_16/0.05)_1px,transparent_1px)] bg-[length:calc(100%/3)_100%] md:bg-[length:calc(100%/6)_100%]" />
      </div>
      <Circles className="-left-47 -top-57 size-105 md:-left-55 md:-top-75 md:size-155" />
      <div className="dot-grid absolute right-2.5 top-4.5 h-30 w-[9.5rem] text-ink/15 [mask-image:linear-gradient(to_bottom_left,black_30%,transparent_92%)] lg:right-[4vw] lg:top-9 lg:h-[10.75rem] lg:w-60 lg:text-ink/20" />
    </div>
  );
}
