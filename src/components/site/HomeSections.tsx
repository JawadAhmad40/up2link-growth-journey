import { AppWindow, ArrowRight, Check, Cpu, Megaphone, Plus, ServerCog, X } from "lucide-react";
import { faqs } from "@/config/site";
import { reveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { BookCallLink, InkShapes, Phrases, Section, SectionTitle } from "./PageBlocks";

const problems = [
  {
    title: "Unclear offer",
    text: "Buyers can't tell why you, so they compare on price.",
  },
  { title: "Wrong market", text: "Good service, aimed at people who don't need it." },
  { title: "No steady outreach", text: "Referrals come and go. Nothing fills the gaps." },
  { title: "Weak follow-up", text: "Replies go cold before a call is booked." },
  { title: "Calls that do not close", text: "Conversations happen, but deals slip away." },
];

export function ProblemSection() {
  return (
    <Section id="problem" index="01" label="The problem">
      <SectionTitle
        id="problem"
        split
        className="mt-7"
        intro="You deliver well, but clients come from referrals and marketplaces. One good month, then silence. Buyers cannot see why you are different, so they pick the cheapest."
      >
        <Phrases of={["Good work.", "Dry months.", "That is the problem."]} />
      </SectionTitle>
      {/* One card in five parts: the 1px gaps let the line color through as dividers */}
      <ul
        {...reveal()}
        className="mt-10 grid gap-px overflow-hidden rounded-3xl border bg-line md:mt-14 md:grid-cols-2 lg:grid-cols-5"
      >
        {problems.map((problem, i) => (
          <li
            key={problem.title}
            className="grid grid-cols-[2.25rem_1fr] content-start bg-white p-6 md:p-7 md:last:col-span-2 lg:row-span-3 lg:grid-cols-1 lg:grid-rows-subgrid lg:gap-y-0 lg:px-6 lg:last:col-span-1"
          >
            <span className="row-span-2 pt-1 font-display text-[0.8125rem] font-extrabold tracking-[0.06em] text-lime-ink lg:row-span-1 lg:mb-12 lg:pt-0">
              0{i + 1}
            </span>
            <h3 className="type-card lg:self-end">{problem.title}</h3>
            <p className="mt-2 text-[0.96875rem] leading-normal text-muted">{problem.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const questions = [
  "What does the market need",
  "How do you market it",
  "How do you offer it",
  "What do you price",
];

export function GtmSection() {
  return (
    <Section id="gtm" index="02" label="GTM first" tone="ink" flipShapes>
      <div className="mt-7 grid gap-x-6 gap-y-9 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <SectionTitle id="gtm" className="lg:col-span-5">
          You do not know who to target?
        </SectionTitle>
        <ul className="divide-y divide-line-dark border-y border-line-dark lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:-mt-7 lg:border-t-0">
          {questions.map((question, i) => (
            <li
              key={question}
              {...reveal(i)}
              className="py-6 font-display text-[1.375rem] font-bold leading-snug tracking-[-0.02em] md:py-8 md:text-[1.75rem]"
            >
              {question}
              <span className="text-lime">?</span>
            </li>
          ))}
        </ul>
        <p
          {...reveal(2)}
          className="font-display text-xl font-bold leading-[1.4] tracking-[-0.015em] md:text-[1.375rem] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end"
        >
          We answer these first. Right market, right offer, right price, right channels.{" "}
          <span className="text-lime">Then pipeline becomes predictable.</span>
        </p>
      </div>
    </Section>
  );
}

const services = [
  { name: "Done For You", text: "We run the system. You take calls and deliver." },
  {
    name: "Done With You",
    text: "We build the plan and guide you weekly. You execute daily.",
  },
  { name: "GTM Planning", text: "Offer, market, price and channel plan before execution." },
];

export function ServicesSection() {
  return (
    <Section id="services" index="04" label="Services" tone="white">
      <SectionTitle id="services" className="mt-7">
        Choose how we work together.
      </SectionTitle>
      <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const lead = i === 0;
          return (
            <li
              key={service.name}
              {...reveal(i)}
              className={cn(
                "flex flex-col rounded-[1.375rem] border p-7 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 md:p-8",
                lead
                  ? "surface-dark border-ink bg-ink text-cream md:col-span-2 lg:col-span-1"
                  : "bg-cream hover:border-ink/25",
              )}
            >
              <span
                className={cn(
                  "font-display text-[0.8125rem] font-extrabold tracking-[0.06em]",
                  lead ? "text-lime" : "text-lime-ink",
                )}
              >
                0{i + 1}
              </span>
              <h3 className="type-card mt-10 md:text-[1.375rem] lg:mt-16">{service.name}</h3>
              <p className={cn("type-body mt-3", lead ? "text-muted-dark" : "text-muted")}>
                {service.text}
              </p>
              <div className="mt-auto pt-8">
                <BookCallLink look="text" />
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

const industries = [
  {
    icon: AppWindow,
    name: "B2B SaaS & Tech",
    text: "Software companies that need steady customer growth.",
  },
  {
    icon: Megaphone,
    name: "Digital Agencies",
    text: "Marketing and web agencies wanting better client acquisition.",
  },
  {
    icon: ServerCog,
    name: "Tech Services",
    text: "IT and consulting firms looking to scale.",
  },
  {
    icon: Cpu,
    name: "B2B Products & AI Solutions",
    text: "Niche products needing sales systems.",
  },
];

export function IndustriesSection() {
  return (
    <Section id="industries" index="05" label="Industries">
      <div className="mt-7 grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <SectionTitle
          id="industries"
          className="lg:col-span-4"
          intro="We help B2B companies get clients with a clear GTM system, built for their market."
        >
          Industries We Serve
        </SectionTitle>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {industries.map(({ icon: Icon, name, text }, i) => (
            <li
              key={name}
              {...reveal(i % 2)}
              className="rounded-[1.375rem] border bg-white p-7 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink/25 md:p-7.5"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-ink text-lime">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="type-card mt-6">{name}</h3>
              <p className="mt-2 leading-[1.6] text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const steps = [
  {
    name: "Diagnose",
    text: "Offer, market, current pipeline and capacity. Honest fit check.",
  },
  { name: "Plan", text: "Channels, target, messages and a written output target." },
  { name: "Build & Launch", text: "System live, first campaigns out." },
  {
    name: "Improve & Scale",
    text: "Weekly reporting, cut what does not work, scale what does, review closing.",
  },
];

export function ProcessSection() {
  return (
    <Section id="process" index="06" label="Process" tone="white">
      <SectionTitle id="process" className="mt-7">
        How we work
      </SectionTitle>
      <ol className="mt-10 grid md:mt-12 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step.name}
              {...reveal(i)}
              className="relative grid grid-cols-[3.375rem_1fr] gap-x-5 pb-9 last:pb-0 md:block md:pb-0"
            >
              {!last && (
                <>
                  <span
                    aria-hidden
                    className="dash-y absolute bottom-2 left-6.75 top-15.5 w-px text-ink/30 md:hidden"
                  />
                  <span
                    aria-hidden
                    className="dash-x absolute -right-3 left-16.5 top-6.75 hidden h-px text-ink/30 lg:block"
                  />
                </>
              )}
              <span
                className={cn(
                  "row-span-2 flex size-13.5 items-center justify-center rounded-full border font-display text-[0.9375rem] font-extrabold",
                  last ? "border-lime bg-lime" : "border-ink/25 bg-cream",
                )}
              >
                0{i + 1}
              </span>
              <h3 className="type-card pt-3 md:mt-6 md:pt-0">{step.name}</h3>
              <p className="mt-2 leading-[1.6] text-muted md:max-w-[17rem]">{step.text}</p>
            </li>
          );
        })}
      </ol>
      <div
        {...reveal()}
        className="type-body mt-11 grid gap-x-12 gap-y-3 *:text-balance rounded-[1.125rem] border bg-cream px-6 py-5.5 text-muted md:mt-14 md:grid-cols-2 md:px-8 md:py-7"
      >
        <p>
          After you agree, we do a planning call and map everything week by week before we start.
        </p>
        <p className="font-semibold text-ink">
          Done For You and Done With You need a minimum of 3 months.
        </p>
      </div>
    </Section>
  );
}

/** The guarantee, set as the page of paper it promises, with each side's part where it signs. */
export function GuaranteeSection() {
  return (
    <Section id="guarantee" index="07" label="Guarantee" tone="ink" flipShapes>
      <div className="mt-7 grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <SectionTitle id="guarantee" className="lg:col-span-5">
          <Phrases of={["A clear target.", "In writing."]} />
        </SectionTitle>
        <div
          {...reveal()}
          className="rounded-3xl bg-cream p-7 text-ink sm:p-9 lg:col-span-7 lg:mt-1 lg:p-11"
        >
          <p className="font-display text-[1.25rem] font-bold leading-[1.4] tracking-[-0.015em] md:text-[1.4375rem]">
            We agree one output target before we start, so success has a shared meaning.
          </p>
          <p className="type-body mt-4 text-balance text-muted">
            If we miss it, we keep working{" "}
            <strong className="inline-block font-semibold text-ink">
              without our management fee
            </strong>{" "}
            until we hit it.
          </p>
          <div className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-6">
            <div className="border-t border-ink pt-4">
              <p className="text-sm text-muted">Up2Linked</p>
              <p className="mt-1.5 text-balance font-semibold leading-snug">
                We guarantee output, not revenue.
              </p>
            </div>
            <div className="border-t border-ink pt-4">
              <p className="text-sm text-muted">You</p>
              <p className="mt-1.5 text-balance font-semibold leading-snug">
                You show up to calls and follow up fast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

const expect = ["Weekly updates", "Qualified conversations", "Honest numbers"];
const doNotExpect = ["Instant clients in week 1", "Guaranteed revenue", "Every channel at once"];

export function ExpectSection() {
  return (
    <Section id="expect" index="08" label="Expectations">
      <SectionTitle id="expect" className="mt-7">
        What to expect — and what not to.
      </SectionTitle>
      <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
        <div
          {...reveal()}
          className="rounded-[1.375rem] border border-lime-line bg-lime-wash p-7 md:p-8"
        >
          <h3 className="type-card">Expect</h3>
          <ul className="mt-4 divide-y divide-ink/12">
            {expect.map((item) => (
              <li key={item} className="type-body flex items-center gap-3.5 py-3.5">
                <Check aria-hidden className="size-4.5 text-lime-deep" strokeWidth={2.75} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div
          {...reveal(1)}
          className="rounded-[1.375rem] border border-ink bg-ink p-7 text-cream md:p-8"
        >
          <h3 className="type-card">Do not expect</h3>
          <ul className="mt-4 divide-y divide-line-dark">
            {doNotExpect.map((item) => (
              <li key={item} className="type-body flex items-center gap-3.5 py-3.5 text-muted-dark">
                <X aria-hidden className="size-4.5 text-lime" strokeWidth={2.75} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" index="09" label="FAQ" tone="white">
      <div className="mt-7 grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <SectionTitle
          id="faq"
          className="self-start lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:col-span-4"
        >
          Questions, answered straight.
        </SectionTitle>
        <div className="border-y lg:col-span-8 lg:-mt-7 lg:border-t-0">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="faq-item group border-t first:border-t-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 md:py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.125rem] font-bold leading-snug tracking-[-0.015em] md:text-[1.1875rem]">
                  {faq.question}
                </h3>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/25 transition duration-250 group-open:rotate-45 group-open:border-lime group-open:bg-lime">
                  <Plus aria-hidden className="size-4.5" />
                </span>
              </summary>
              <p className="type-body max-w-[42rem] pb-6 pr-10 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Closing call to action, centered like the hero it answers. */
export function FinalCta() {
  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="surface-dark relative overflow-hidden bg-ink text-cream"
    >
      <InkShapes />
      <div className="container-site relative py-20 text-center md:py-32">
        <h2 id="book-title" className="type-section mx-auto max-w-[42rem]">
          Ready for steady client conversations?
        </h2>
        <p className="mx-auto mt-5 max-w-[35rem] text-balance text-[1.0625rem] leading-[1.6] text-muted-dark md:text-lg">
          Tell us where you are today. We will tell you honestly if we are the right fit.
        </p>
        <BookCallLink look="lime" className="mt-9 w-full sm:w-auto" />
      </div>
    </section>
  );
}
