import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: any; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SALocations | Bespoke Luxury Journeys" },
      {
        name: "description",
        content:
          "SALocations designs bespoke luxury journeys, film production logistics, concierge services and destination marketing across South Africa.",
      },
      { name: "author", content: "SALocations" },
      { property: "og:title", content: "SALocations | Bespoke Luxury Journeys" },
      {
        property: "og:description",
        content:
          "SALocations designs bespoke luxury journeys, film production logistics, concierge services and destination marketing across South Africa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SALocations" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.jpg", type: "image/jpeg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      { rel: "canonical", href: "https://www.salocations.com/" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "SA Locations LLM Summary" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://www.salocations.com/#organization",
              "name": "SALocations",
              "legalName": "SALocations (Pty) Ltd",
              "url": "https://www.salocations.com/",
              "logo": "https://www.salocations.com/favicon.jpg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "23 Mount Rhodes Ave",
                "addressLocality": "Hout Bay, Cape Town",
                "addressRegion": "Western Cape",
                "postalCode": "7806",
                "addressCountry": "ZA"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+27-73-492-1998",
                "contactType": "customer service",
                "email": "jardin@salocations.com"
              },
              "sameAs": [
                "https://www.youtube.com/@salocations",
                "https://www.instagram.com/salocations",
                "https://www.linkedin.com/company/salocations"
              ]
            },
            {
              "@type": "WebSite",
              "@id": "https://www.salocations.com/#website",
              "url": "https://www.salocations.com/",
              "name": "SALocations",
              "publisher": {
                "@id": "https://www.salocations.com/#organization"
              }
            }
          ]
        })
      }
    ]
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
