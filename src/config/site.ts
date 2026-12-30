/**
 * Business settings for Up2Linked. The page copy follows the owner's brief word for word, so
 * change wording only with the owner's approval.
 */

export const siteConfig = {
  name: "Up2Linked",
  url: "https://up2linked.com",
  /**
   * Where every "Book a Planning Call" button goes, e.g. a Calendly link. While this is null the
   * buttons only scroll to the closing section, so set it before publishing.
   */
  bookingUrl: null as string | null,
};

/** Link attributes shared by everything that says "Book a Planning Call". */
export const bookingLink = siteConfig.bookingUrl
  ? { href: siteConfig.bookingUrl, target: "_blank", rel: "noopener" }
  : { href: "/#book" };

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/#industries" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

/** Shown in the FAQ section and repeated word for word in the page's FAQ structured data. */
export const faqs = [
  {
    question: "Who do you work with?",
    answer:
      "Agencies, high-skill freelancers and B2B companies with a service people pay for and the capacity to deliver.",
  },
  {
    question: "Which channel comes first?",
    answer:
      "It depends on your buyer, offer and budget. We start with the 2 best-fit channels and add more after proof.",
  },
  {
    question: "Do you run ads?",
    answer: "Only after your offer and outbound show signal. No ads to an unproven offer.",
  },
  {
    question: "Who owns the accounts and data?",
    answer: "You do. Tools are in your name. Lists and data stay with you.",
  },
  {
    question: "What if it does not work?",
    answer:
      "You get a written target and weekly numbers. If we miss the target, we keep working without our management fee until we hit it.",
  },
  {
    question: "How does pricing work?",
    answer:
      "After the planning call and diagnosis, you get a clear written proposal. No price guessing before we check fit.",
  },
];
