import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/site/Footer";
import { Navigation } from "@/components/site/Navigation";
import { faqs, siteConfig } from "@/config/site";
import { Route } from "@/routes/index";

// The page as the server sends it, before any JavaScript runs
const Home = Route.options.component!;
const page = document.createElement("div");
page.innerHTML = renderToStaticMarkup(
  <>
    <Navigation />
    <Home />
    <Footer />
  </>,
);

describe("homepage", () => {
  it("has a section behind every link in the page", () => {
    const targets = [...page.querySelectorAll('a[href^="/#"]')].map((a) =>
      a.getAttribute("href")!.slice(2),
    );
    expect(targets.length).toBeGreaterThan(0);
    for (const id of new Set(targets)) {
      expect(page.querySelector(`[id="${id}"]`), `#${id}`).not.toBeNull();
    }
  });

  it("opens the booking page from every call link", () => {
    const callLinks = [...page.querySelectorAll("a")].filter((a) =>
      a.textContent?.includes("Book a Planning Call"),
    );
    expect(callLinks.length).toBeGreaterThan(0);
    for (const link of callLinks) {
      expect(link.getAttribute("href")).toBe(siteConfig.bookingUrl);
    }
  });

  it("has one h1, and names every section after its own heading", () => {
    expect(page.querySelectorAll("h1")).toHaveLength(1);
    for (const section of page.querySelectorAll("section")) {
      const heading = section.querySelector("h1, h2");
      expect(heading?.id, section.id).toBe(section.getAttribute("aria-labelledby"));
    }
  });

  it("shows every FAQ, with the first one open", () => {
    const items = [...page.querySelectorAll("#faq details")];
    expect(items.map((item) => item.querySelector("h3")?.textContent)).toEqual(
      faqs.map((faq) => faq.question),
    );
    expect(items.map((item) => item.hasAttribute("open"))).toEqual(faqs.map((_, i) => i === 0));
  });

  it("keeps to the owner's rules on wording", () => {
    const text = page.textContent ?? "";
    expect(text).toContain("We bring you qualified client conversations that turn into money.");
    expect(text).not.toMatch(/up2linkd/i);
    expect(text).not.toMatch(/cold.?call/i);
    expect(text).not.toMatch(/[$€£]\s?\d/);
    expect(text).not.toMatch(/professional services|legal|hr tech|fintech|dtc|pakistan/i);
  });
});
