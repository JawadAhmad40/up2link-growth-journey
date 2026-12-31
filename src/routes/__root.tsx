import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { buttonStyles } from "@/components/site/buttonStyles";
import { Footer } from "@/components/site/Footer";
import { Navigation } from "@/components/site/Navigation";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <section className="container-site flex min-h-[65svh] flex-col items-start justify-center py-20">
      <p className="eyebrow text-muted">404</p>
      <h1 className="type-section mt-5">Page not found</h1>
      <p className="type-body mt-4 max-w-md text-muted">
        The page you're looking for doesn't exist or has moved.
      </p>
      <a href="/" className={`${buttonStyles.dark} mt-8`}>
        Go to the homepage
      </a>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <section className="container-site flex min-h-screen flex-col items-start justify-center py-20">
      <h1 className="type-section">This page didn't load</h1>
      <p className="type-body mt-4 max-w-md text-muted">
        Something went wrong on our end. You can try again or head back home.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className={buttonStyles.dark}
        >
          Try again
        </button>
        <a href="/" className="lime-underline px-0.5 py-3 font-bold">
          Go home
        </a>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Up2Linked" },
      { name: "description", content: "GTM partner for B2B growth." },
      { property: "og:site_name", content: "Up2Linked" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "theme-color", content: "#F4F1E6" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Manrope:wght@700..800&display=swap",
      },
      {
        // Only the letters of "money", the one word set in a serif
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,560&text=money&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Raise the number when an icon changes, because browsers keep the old one for days
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "32x32" },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="overflow-x-clip">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
