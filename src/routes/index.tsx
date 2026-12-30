import { createFileRoute } from "@tanstack/react-router";
import { BuildSection } from "@/components/site/BuildSection";
import { HeroSection } from "@/components/site/HeroSection";
import {
  ExpectSection,
  FaqSection,
  FinalCta,
  GtmSection,
  GuaranteeSection,
  IndustriesSection,
  ProblemSection,
  ProcessSection,
  ServicesSection,
} from "@/components/site/HomeSections";
import { faqs, siteConfig } from "@/config/site";
import { useReveal } from "@/hooks/use-reveal";

const title = "Up2Linked — Qualified Client Conversations That Turn Into Money";
const description =
  "Done-for-you GTM system for agencies and B2B companies. Upwork, LinkedIn, email and ads, chosen by fit. Written output target, weekly reporting.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteConfig.url}/` },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      },
    ],
    links: [{ rel: "canonical", href: `${siteConfig.url}/` }],
  }),
  component: Home,
});

function Home() {
  useReveal();
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <GtmSection />
      <BuildSection />
      <ServicesSection />
      <IndustriesSection />
      <ProcessSection />
      <GuaranteeSection />
      <ExpectSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
