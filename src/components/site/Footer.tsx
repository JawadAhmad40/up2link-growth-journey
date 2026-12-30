import { bookingLink, navLinks } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";

const footerLink =
  "inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-muted-dark transition-colors hover:text-cream";

/** No email or phone here: the owner's brief leaves contact details out until they're approved. */
export function Footer() {
  return (
    <footer className="surface-dark border-t border-line-dark bg-ink text-cream">
      <div className="container-site py-11 md:pb-10 md:pt-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="/#top" aria-label="Up2Linked home" className="text-2xl">
              <BrandWordmark dark />
            </a>
            <p className="mt-3.5 text-[0.9375rem] text-muted-dark">GTM partner for B2B growth.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 md:-mt-2 md:justify-end">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a {...bookingLink} className={footerLink}>
                  Book a Planning Call
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-line-dark pt-6 text-sm text-muted-dark">
          © {new Date().getFullYear()} Up2Linked
        </p>
      </div>
    </footer>
  );
}
