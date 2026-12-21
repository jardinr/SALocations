import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Mail, MessageCircle, Phone } from "lucide-react";

const CANONICAL = "https://www.salocations.com/pricelist";

export const Route = createFileRoute("/pricelist")({
  head: () => ({
    meta: [
      { title: "Rates & Pricelist (POA) | SALocations — Hout Bay, Cape Town" },
      {
        name: "description",
        content:
          "Summary of all SALocations bespoke categories — Film & Photography Locations, Production Support, Luxury Experiences, Antarctica Expeditions, Digital Nomad Concierge, and Events. All rates are POA.",
      },
      { property: "og:title", content: "Rates & Pricelist (POA) | SALocations" },
      {
        property: "og:description",
        content:
          "All SALocations locations, production support, luxury experiences, and Antarctic expeditions are quoted individually (POA). Request a tailored rate card directly.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
  }),
  component: PricelistPage,
});

interface PriceCategory {
  n: string;
  title: string;
  summary: string;
  details: string[];
  link?: { to: "/scouted-images-database" | "/digital-nomad-concierge-cape-town" | "/event-planning"; label: string };
}

const POA_CATEGORIES: PriceCategory[] = [
  {
    n: "01",
    title: "Film & Photography Locations",
    summary:
      "Curated Cape Town & Winelands residences including private gated estates in Franschhoek and Noordhoek.",
    details: [
      "Daily stills and commercial filming location fees",
      "Technical recces, holds, and overtime structuring",
      "Direct owner liaison and estate access registration",
    ],
    link: { to: "/scouted-images-database", label: "Browse 11 Locations" },
  },
  {
    n: "02",
    title: "Production Support & Permitting",
    summary:
      "End-to-end scouting, municipal permitting, crew logistics, and on-set management across South Africa.",
    details: [
      "Location scouting & dedicated recce days",
      "City of Cape Town & SANParks film and drone permits",
      "Location management, unit parking & security protocols",
    ],
  },
  {
    n: "03",
    title: "Luxury Experiences & Concierge",
    summary:
      "Handcrafted private itineraries combining coast, Winelands, conservation, and executive hospitality.",
    details: [
      "Private villas, yachts, helicopters & chauffeur transfers",
      "Sabi Sand, Kruger & Cornellskop conservation access",
      "VIP security, private chefs & discreet hosting",
    ],
  },
  {
    n: "04",
    title: "Antarctica Expeditions",
    summary:
      "Part of our Experiences portfolio — fly-in private charters departing Cape Town to the white continent.",
    details: [
      "Emperor penguin expeditions (Weddell Sea)",
      "Private South Pole charters & Wolf's Fang access",
      "Ultima wilderness camp multi-day itineraries",
    ],
  },
  {
    n: "05",
    title: "Digital Nomad & Creator Concierge",
    summary:
      "Tailored arrival setup, monthly lifestyle support, and high-production stays for creators and remote teams.",
    details: [
      "Solar-backed & Starlink-verified creator villas",
      "Airport greeting, SIM, workspace & transport setup",
      "Local camera crew, drone pilots & brand shoot support",
    ],
    link: { to: "/digital-nomad-concierge-cape-town", label: "Explore Nomad Concierge" },
  },
  {
    n: "06",
    title: "Event Planning, Drone Content & Property Sales",
    summary:
      "Exclusive venue sourcing, cinematic 4K aerial reels, and high-yield coastal or Winelands real estate.",
    details: [
      "Private event curation, marketing & venue management",
      "Licensed commercial drone & destination film reels",
      "Bespoke residential & investment property sourcing",
    ],
    link: { to: "/event-planning", label: "Explore Event Planning" },
  },
];

function PricelistPage() {
  const waUrl = `https://wa.me/27734921998?text=${encodeURIComponent(
    "Hi Jardin, please share the SALocations rate card / POA quote for my brief:",
  )}`;
  const mailUrl = `mailto:jardin@salocations.com?subject=${encodeURIComponent(
    "SALocations Rate Card / Pricelist Request (POA)",
  )}&body=${encodeURIComponent(
    "Hi Jardin,\n\nPlease send me a tailored rate card / POA quote for the following:\n- Service / Location:\n- Preferred dates:\n- Group / crew size:\n- Notes:\n\nThank you,",
  )}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main className="mx-auto max-w-[1400px] px-6 pt-32 pb-20 md:px-12 md:pt-40">
        {/* Hero */}
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="eyebrow">Base · Hout Bay, Cape Town · South Africa</span>
          </div>
          <h1 className="font-display text-5xl leading-[1.04] tracking-tight text-foreground md:text-7xl">
            Rates &amp; <em className="not-italic text-gold">Pricelist</em>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Every location, production brief, bespoke experience, and expedition is quoted
            individually as <strong className="font-medium text-foreground">POA</strong> (Price on
            Application) based on your dates, season, crew or guest count, and access scope.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-background hover:bg-gold-soft transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Request Rate Card</span>
            </a>
            <a
              href={mailUrl}
              className="inline-flex items-center gap-2.5 rounded-full border border-border px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-foreground hover:border-gold hover:text-gold transition"
            >
              <Mail className="h-4 w-4 text-gold" />
              <span>Email Brief</span>
            </a>
          </div>
        </div>

        {/* POA Categories Grid */}
        <section aria-label="POA service categories" className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {POA_CATEGORIES.map((cat) => (
            <article
              key={cat.n}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition hover:border-gold/50"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-sm tracking-[0.2em] text-gold">{cat.n}</span>
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-soft">
                    POA
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl leading-snug text-foreground md:text-3xl">
                  {cat.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cat.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-xs text-foreground/90">
                  {cat.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {cat.link && (
                <div className="mt-6 pt-4 border-t border-border/60">
                  <Link
                    to={cat.link.to}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft hover:text-gold transition"
                  >
                    {cat.link.label}
                  </Link>
                </div>
              )}
            </article>
          ))}
        </section>

        {/* Rate-Card Request Strip */}
        <section
          id="request"
          className="mt-16 rounded-2xl border border-gold/30 bg-surface p-8 md:p-12"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="eyebrow mb-3 text-gold">Tailored Quote &amp; Rate Card</div>
              <h2 className="font-display text-3xl leading-tight text-foreground md:text-5xl">
                Send your brief for an exact quote.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                Share your preferred dates, location reference or experience category, and crew or
                guest numbers. Jardin Roestorff handles every rate-card request personally from our
                Hout Bay, Cape Town base.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:min-w-[260px]">
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-background hover:bg-gold-soft transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Rate Card</span>
              </a>
              <a
                href={mailUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-foreground hover:border-gold hover:text-gold transition"
              >
                <Mail className="h-4 w-4 text-gold" />
                <span>Email Rate Card</span>
              </a>
              <a
                href="tel:+27734921998"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground hover:border-gold hover:text-gold transition"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>+27 73 492 1998</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background pt-14 pb-28 lg:py-14">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-12">
          <Link to="/" className="flex items-baseline gap-3">
            <span className="font-display text-xl tracking-[0.2em]">SALocations</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              Hout Bay, Cape Town
            </span>
          </Link>
          <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
            Founder: Jardin Roestorff · Base: Hout Bay, Cape Town, South Africa
          </p>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
