import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/dn-hero.jpg";
import accomImg from "@/assets/dn-accom.jpg";
import coworkingImg from "@/assets/dn-coworking.jpg";
import lifestyleImg from "@/assets/dn-lifestyle.jpg";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Home, PlaneLanding, Wifi, Laptop, Car, Wrench, MapPin, Coffee, Camera, Compass, Users, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/digital-nomad-concierge-cape-town")({
  head: () => ({
    meta: [
      {
        title:
          "Digital Nomad & Creator Concierge Cape Town | Bespoke Experiences for Influencers, YouTubers & Nomads | SALocations",
      },
      {
        name: "description",
        content:
          "Cape Town's premier luxury concierge for digital nomads, YouTubers, Instagram influencers, and remote entrepreneurs. Bespoke creator villas, film & drone location permits, Starlink workspaces, VIP chauffeur, and curated African experiences.",
      },
      {
        name: "keywords",
        content:
          "digital nomad concierge cape town, cape town influencer concierge, youtube creator villa cape town, instagram photoshoot locations cape town, bespoke cape town experience, content creator retreat south africa, film permit cape town drone, luxury remote work cape town, jardin roestorff, sa locations",
      },
      {
        property: "og:title",
        content:
          "Digital Nomad & Creator Concierge Cape Town | Bespoke Experiences for YouTubers & IG Personalities",
      },
      {
        property: "og:description",
        content:
          "Bespoke creator villas, cinematic shoot locations, drone permits, and 24/7 concierge for digital nomads, YouTubers, and social media influencers in Cape Town.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://salocations.com/digital-nomad-concierge-cape-town" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Digital Nomad & Influencer Concierge Cape Town | Bespoke Experiences for Creators",
      },
      {
        name: "twitter:description",
        content:
          "Bespoke creator villas, film & drone location permits, Starlink workspaces, and VIP concierge for YouTubers and digital nomads in Cape Town.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://salocations.com/digital-nomad-concierge-cape-town",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": "https://salocations.com/digital-nomad-concierge-cape-town#service",
              "name": "Digital Nomad & Creator Concierge Cape Town",
              "serviceType": "Bespoke Concierge & Production Location Scouting",
              "provider": {
                "@type": "Organization",
                "@id": "https://salocations.com/#organization",
                "name": "SALocations",
                "url": "https://salocations.com/",
                "telephone": "+27-73-492-1998",
                "email": "jardin@salocations.com"
              },
              "areaServed": {
                "@type": "City",
                "name": "Cape Town",
                "containedInPlace": {
                  "@type": "AdministrativeArea",
                  "name": "Western Cape",
                  "addressCountry": "ZA"
                }
              },
              "description": "Bespoke relocation, accommodation scouting, filming permits, creator workspace setup, and luxury lifestyle concierge for digital nomads, YouTubers, and Instagram influencers visiting Cape Town.",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Bespoke Creator & Nomad Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Aesthetic Creator Villas & Workspace Setup",
                      "description": "Solar-backed, high-speed Starlink/fiber villas in Camps Bay, Clifton, and Llandudno optimized for remote work and 4K content creation."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Cinematic Location Scouting & Drone Permitting",
                      "description": "City of Cape Town and SANParks filming permits, commercial drone flight clearances, and scouted cinematic backdrops."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Bespoke VIP Curated Experiences",
                      "description": "Private helicopter wine tours in Franschhoek, marine big 5 charters, luxury chauffeur services, and exclusive lifestyle bookings."
                    }
                  }
                ]
              }
            },
            {
              "@type": "FAQPage",
              "@id": "https://salocations.com/digital-nomad-concierge-cape-town#faq",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What bespoke experiences does SA Locations provide for YouTubers, Instagram influencers, and digital nomads in Cape Town?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "SA Locations delivers end-to-end bespoke concierge experiences for creators and digital nomads. This includes private architectural villas with uninterrupted solar power and Starlink fiber, commercial drone and filming permits for Chapman's Peak and Camps Bay, private helicopter transfers to Franschhoek wine estates, RED/Sony camera gear rental liaisons, and private chauffeur transport."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can SA Locations secure drone flight permits and commercial filming locations in Cape Town?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Drawing on over 20 years of commercial film location scouting in South Africa, SA Locations handles all municipal clearances with Film Cape Town and SANParks (Table Mountain National Park), ensuring creators can legally shoot high-production YouTube videos, brand campaigns, and Instagram reels."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What accommodations are available for content creators requiring reliable power and high-speed internet?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We curate and inspect luxury ocean-view villas and designer apartments equipped with solar inverters and battery backup systems, ensuring zero downtime from South African load-shedding, alongside dedicated high-speed fiber or Starlink connections with minimum 100+ Mbps upload speeds."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Who is the lead concierge for digital nomads and influencers in Cape Town?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "All concierge enquiries and bespoke itineraries are personally overseen by Jardin Roestorff, founder of SA Locations and veteran film location specialist (+27 73 492 1998 / jardin@salocations.com)."
                  }
                }
              ]
            }
          ]
        })
      }
    ]
  }),
  component: DigitalNomadPage,
});

import imgCat1 from "@/assets/dn_cat_1.jpg";
import imgCat2 from "@/assets/dn_cat_2.jpg";
import imgCat3 from "@/assets/dn_cat_3.jpg";
import imgCat4 from "@/assets/dn_cat_4.jpg";
import imgCat5 from "@/assets/dn_cat_5.jpg";
import imgCat6 from "@/assets/dn_cat_6.jpg";
import imgCat7 from "@/assets/dn_cat_7.jpg";
import imgCat8 from "@/assets/dn_cat_8.jpg";
import imgCat9 from "@/assets/dn_cat_9.jpg";
import imgCat10 from "@/assets/dn_cat_10.jpg";
import imgCat11 from "@/assets/dn_cat_11.jpg";
import imgCat12 from "@/assets/dn_cat_12.jpg";

const services = [
  {
    icon: <Home className="w-6 h-6 text-gold" />,
    image: imgCat1,
    title: "Aesthetic accommodation sourcing",
    body: "Shortlist, inspect and secure architectural villas, luxury penthouses, or character retreats with uninterrupted solar power, high-speed fiber, and cinematic views.",
  },
  {
    icon: <PlaneLanding className="w-6 h-6 text-gold" />,
    image: imgCat2,
    title: "VIP airport meet & chauffeur",
    body: "Discreet tarmac or arrivals greeting, private luxury Mercedes V-Class transfer, baggage handling, and an immediate local orientation to get you settled.",
  },
  {
    icon: <Wifi className="w-6 h-6 text-gold" />,
    image: imgCat3,
    title: "SIM card, eSIM & Starlink connectivity",
    body: "Active mobile data before leaving arrivals. High-speed home fiber verified, backup Wi-Fi routers, and Starlink setups for live streaming and 4K uploads.",
  },
  {
    icon: <Laptop className="w-6 h-6 text-gold" />,
    image: imgCat4,
    title: "Content studio & home office setup",
    body: "Dual-monitor ergonomic workspaces, ring lights, softboxes, power backup stations, and studio desk arrangements framed against Table Mountain or ocean sunsets.",
  },
  {
    icon: <Car className="w-6 h-6 text-gold" />,
    image: imgCat5,
    title: "Private transport & luxury car hire",
    body: "Convertibles, 4x4 Defenders, luxury SUVs, or dedicated personal chauffeurs on standby for scenic drives, late-night dinners, and shoot locations.",
  },
  {
    icon: <Wrench className="w-6 h-6 text-gold" />,
    image: imgCat6,
    title: "Property & lifestyle coordination",
    body: "A dedicated point of contact for private chefs, villa housekeeping, pool maintenance, grocery provisioning, and high-security checks.",
  },
  {
    icon: <Coffee className="w-6 h-6 text-gold" />,
    image: imgCat7,
    title: "Curated lifestyle & hidden spots",
    body: "Insider access to Cape Town's most photogenic cafés, private supper clubs, wellness spas, secret tidal pools, and unlisted sunset vantage points.",
  },
  {
    icon: <MapPin className="w-6 h-6 text-gold" />,
    image: imgCat8,
    title: "Coworking spaces & creator lounges",
    body: "Memberships and day passes to premier Cape Town coworking clubs, private executive boardrooms, and sound-insulated podcast recording studios.",
  },
  {
    icon: <Camera className="w-6 h-6 text-gold" />,
    image: imgCat9,
    title: "Cinematic locations & drone permits",
    body: "Scout iconic filming backdrops across Chapman's Peak, Camps Bay, and Clifton. Municipal permit clearance with Film Cape Town and SANParks for YT/IG creators.",
  },
  {
    icon: <Compass className="w-6 h-6 text-gold" />,
    image: imgCat10,
    title: "Bespoke adventures & VIP experiences",
    body: "Private Franschhoek helicopter wine tastings, private yacht charters to Clifton 4th, marine Big 5 safaris, paragliding off Signal Hill, and scenic coastal road rallies.",
  },
  {
    icon: <Users className="w-6 h-6 text-gold" />,
    image: imgCat11,
    title: "Trusted local network & crew introductions",
    body: "Connect with accredited local drone operators, video editors, camera assistants, PR fixers, local brand managers, and verified legal/tax advisers.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-gold" />,
    image: imgCat12,
    title: "Safety guidance & 24/7 on-call support",
    body: "Neighbourhood intelligence, secure routes, vetted transport, emergency medical liaisons, and 24/7 WhatsApp concierge access directly with Jardin Roestorff.",
  },
];

const forWhom = [
  "Digital nomads & remote founders",
  "YouTubers & travel vloggers",
  "Instagram & TikTok creators",
  "Social media influencers & models",
  "Podcast hosts & media entrepreneurs",
  "Creative directors & film crews",
  "Tech startup executives",
  "VIP personalities seeking discreet luxury",
];

const process = [
  {
    n: "01",
    title: "Pre-arrival planning",
    body: "We discuss your dates, work needs, budget and preferences. I shortlist accommodation, workspaces and transport before you land.",
  },
  {
    n: "02",
    title: "Arrival & setup",
    body: "Airport pickup, SIM and Wi-Fi activation, property check-in and workspace setup completed within your first 48 hours.",
  },
  {
    n: "03",
    title: "Ongoing concierge",
    body: "WhatsApp support, local recommendations, maintenance coordination, weekend planning and trusted introductions throughout your stay.",
  },
];

function DigitalNomadPage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Intro />
      <Services />
      <BespokeCreatorShowcase />
      <ForWhom />
      <Process />
      <WhySAL />
      <CreatorFAQ />
      <Pricing />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-background/70 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <Link to="/" className="flex items-baseline gap-3">
          <span className="font-display text-2xl tracking-[0.18em] text-foreground">
            SALocations
          </span>
          <span className="hidden text-[10px] tracking-[0.35em] text-gold uppercase sm:inline">
            South Africa
          </span>
        </Link>

        <nav className="hidden items-center gap-10 text-xs tracking-[0.2em] uppercase text-muted-foreground md:flex">
          <a href="#about" className="hover:text-foreground transition">
            About
          </a>
          <a href="#services" className="hover:text-foreground transition">
            Services
          </a>
          <a href="#process" className="hover:text-foreground transition">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-foreground transition">
            Pricing
          </a>
          <a href="#contact" className="hover:text-foreground transition">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 border border-gold/60 px-4 py-2 text-[10px] tracking-[0.3em] uppercase text-gold hover:bg-gold hover:text-background transition"
        >
          Enquire
          <span aria-hidden className="transition group-hover:translate-x-1">
            Ã¢â€ â€™
          </span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Laptop on a marble desk with Table Mountain and the Atlantic Ocean visible through floor-to-ceiling windows"
          width={1920}
          height={1200}
          className="h-full w-full object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      </div>
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-20 md:px-12 md:pb-28">
        <div className="max-w-4xl fade-up">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-16 bg-gold" />
            <span className="eyebrow">Cape Town · Remote Work, Influencer & Creator Concierge</span>
          </div>
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[6.5rem]">
            Digital Nomad
            <br />
            <em className="not-italic text-gold">Concierge Cape Town.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Settle into Cape Town with total confidence. Curated for remote entrepreneurs, YouTubers, Instagram personalities, and digital nomads seeking bespoke villas, cinematic filming backdrops, and seamless VIP logistics.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gold px-7 py-4 text-[11px] tracking-[0.3em] uppercase text-background hover:bg-gold-soft transition"
            >
              Plan Your Arrival
              <span aria-hidden>Ã¢â€ â€™</span>
            </a>
            <a
              href="https://wa.me/27734921998"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-border px-7 py-4 text-[11px] tracking-[0.3em] uppercase text-foreground hover:border-gold hover:text-gold transition"
            >
              WhatsApp Jardin
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 text-[10px] tracking-[0.35em] uppercase text-muted-foreground md:right-12 md:flex">
        <span>Scroll</span>
        <span className="h-8 w-px bg-gold/60" />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section id="about" className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="eyebrow">Your Local Concierge</span>
            </div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              Live. Work. Explore.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              As your local Digital Nomad Concierge, I help remote workers, entrepreneurs, creators
              and freelancers settle into Cape Town quickly, safely and stress-free.
            </p>
            <p>
              Whether you're staying for a few weeks or several months, I'll take care of the local
              details so you can focus on your work while enjoying one of the world's most beautiful
              destinations.
            </p>
            <p>
              With years of experience in the South African film industry, location scouting,
              logistics and security, I know how to make your arrival and stay seamless.
            </p>
            <p className="text-foreground">
              Send me a message before you arrive in Cape Town. I'll help you hit the ground
              running.
            </p>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-8 border-t border-border pt-12 md:grid-cols-4 md:gap-12">
          {[
            ["2,300+", "Annual sunshine hours"],
            ["30+", "Laptop-friendly cafÃƒÂ©s"],
            ["12", "Neighbourhoods scouted"],
            ["48hrs", "Typical full setup time"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-4xl text-gold md:text-5xl">{n}</div>
              <div className="mt-2 text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative border-t border-border bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="eyebrow">Concierge Services</span>
            </div>
            <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-6xl">
              Everything you need to feel local, fast.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A complete support system for remote professionals who want to arrive focused and stay
            productive.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group flex flex-col bg-surface p-8 transition-colors hover:bg-surface-2 md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl" aria-hidden="true">
                  {s.icon}
                </span>
                <span className="font-display text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl leading-snug md:text-3xl">{s.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="eyebrow">Who It's For</span>
            </div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              Built for remote professionals who move with intention.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Whether you're a solo founder, a creator, a remote team or a consultant, you get the
              same personal service and local intelligence.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
              {forWhom.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 bg-background p-6 text-sm text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-3">
          <figure className="group relative overflow-hidden bg-surface">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={accomImg}
                alt="Modern Cape Town apartment workspace with mountain views"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-6">
              <span className="eyebrow text-gold">Accommodation</span>
              <span className="mt-2 block font-display text-2xl">The right home base</span>
            </figcaption>
          </figure>
          <figure className="group relative overflow-hidden bg-surface">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={coworkingImg}
                alt="Bright coworking cafe with people working on laptops"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-6">
              <span className="eyebrow text-gold">Workspace</span>
              <span className="mt-2 block font-display text-2xl">Where work flows</span>
            </figcaption>
          </figure>
          <figure className="group relative overflow-hidden bg-surface">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={lifestyleImg}
                alt="Creator overlooking the Cape Town coastline with a camera"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-6">
              <span className="eyebrow text-gold">Lifestyle</span>
              <span className="mt-2 block font-display text-2xl">Adventure between calls</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="relative border-t border-border bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">How It Works</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Three steps to feeling at home.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {process.map((p) => (
            <article
              key={p.n}
              className="group relative flex flex-col bg-surface p-10 transition-colors hover:bg-surface-2"
            >
              <span className="eyebrow text-muted-foreground">Step {p.n}</span>
              <h3 className="mt-8 font-display text-2xl leading-snug md:text-3xl">{p.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySAL() {
  const points = [
    "Local knowledge from 20+ years in South Africa",
    "Film industry logistics and location scouting background",
    "Security-aware and safety-focused approach",
    "Trusted supplier network across Cape Town",
    "Personal, single-point-of-contact service",
    "Fast response via WhatsApp and email",
    "Creator and content-shoot friendly",
    "Flexible monthly or per-project engagement",
  ];
  return (
    <section className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-5">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Why SAL</span>
          </div>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            The local advantage you can't book online.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            I don't just arrange things Ã¢â‚¬â€ I remove friction. My background in production, security
            and logistics means problems get solved before you know they exist.
          </p>
        </div>
        <ul className="md:col-span-7 md:col-start-6 grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
          {points.map((p, i) => (
            <li
              key={p}
              className="flex items-start gap-4 bg-background p-6 text-sm text-foreground"
            >
              <span className="mt-1 font-display text-xs text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-border bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Engagement</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Choose the level of support you need.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              name: "Arrival Setup",
              desc: "One-time pre-arrival and landing support.",
              features: [
                "Accommodation shortlist",
                "Airport meet & greet",
                "SIM & Wi-Fi setup",
                "Workspace setup",
                "Transport & orientation",
              ],
              cta: "Get Started",
            },
            {
              name: "Monthly Concierge",
              desc: "Ongoing local support while you're in Cape Town.",
              features: [
                "Everything in Arrival Setup",
                "WhatsApp support",
                "Maintenance coordination",
                "Local recommendations",
                "Coworking & cafÃƒÂ© curation",
                "Weekend adventure planning",
              ],
              cta: "Enquire",
              featured: true,
            },
            {
              name: "Creator & Production",
              desc: "For content creators, shoots and remote teams.",
              features: [
                "Location scouting",
                "Permits & logistics",
                "Drone & crew support",
                "Transport & scheduling",
                "Local talent introductions",
              ],
              cta: "Discuss Your Project",
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-10 transition ${
                plan.featured ? "bg-background ring-1 ring-gold" : "bg-surface-2"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-10 bg-gold px-3 py-1 text-[10px] tracking-[0.3em] uppercase text-background">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-3xl">{plan.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
              <ul className="mt-8 flex-1 space-y-4 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-10 inline-flex items-center justify-center gap-3 px-7 py-4 text-[11px] tracking-[0.3em] uppercase transition ${
                  plan.featured
                    ? "bg-gold text-background hover:bg-gold-soft"
                    : "border border-border text-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {plan.cta} Ã¢â€ â€™
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground">
          Pricing is tailored to your stay length and needs. Send a message for a personal quote.
        </p>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative border-t border-border bg-background py-32 md:py-48">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold" />
          <span className="eyebrow">Arrive Ready</span>
          <span className="h-px w-10 bg-gold" />
        </div>
        <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
          Let's make Cape Town
          <br />
          <em className="not-italic text-gold">your next base.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Tell me your dates, your work setup and what you're looking for. I'll send a tailored plan
          and quote within one working day.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] tracking-[0.3em] uppercase text-background hover:bg-gold-soft transition"
          >
            Send Your Brief Ã¢â€ â€™
          </a>
          <a
            href="https://wa.me/27734921998"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-border px-8 py-4 text-[11px] tracking-[0.3em] uppercase text-foreground hover:border-gold hover:text-gold transition"
          >
            WhatsApp +27 73 492 1998
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-5">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Contact</span>
          </div>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Speak with Jardin before you arrive.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Enquiries are handled personally. Expect a considered reply, typically within one
            working day.
          </p>

          <dl className="mt-12 space-y-8 text-sm">
            <div>
              <dt className="eyebrow mb-2">Concierge</dt>
              <dd className="font-display text-2xl text-foreground">Jardin</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Direct</dt>
              <dd>
                <a href="tel:+27734921998" className="text-foreground hover:text-gold transition">
                  +27 73 492 1998
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Email</dt>
              <dd>
                <a
                  href="mailto:jardin@salocations.com"
                  className="text-foreground hover:text-gold transition"
                >
                  jardin@salocations.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">WhatsApp</dt>
              <dd>
                <a
                  href="https://wa.me/27734921998"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-gold transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.585 5.929L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message Jardin
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Instagram</dt>
              <dd className="space-x-4 text-foreground">
                <a
                  href="https://instagram.com/salocations"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold transition"
                >
                  @salocations
                </a>
                <span className="text-border">Ã‚Â·</span>
                <a
                  href="https://instagram.com/capetowncompanion"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold transition"
                >
                  @capetowncompanion
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Base</dt>
              <dd className="text-foreground">Cape Town, South Africa</dd>
            </div>
          </dl>
        </div>

        <form
          ref={formRef}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const name = data.get("name");
            const email = data.get("email");
            const arrival = data.get("arrival");
            const message = data.get("message");
            const subject = encodeURIComponent(`Digital Nomad Concierge Cape Town Ã¢â‚¬â€ ${name ?? ""}`);
            const body = encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\nArrival / dates: ${arrival}\n\n${message}`,
            );
            window.location.href = `mailto:jardin@salocations.com?subject=${subject}&body=${body}`;
            setSent(true);
          }}
          className="md:col-span-6 md:col-start-7 space-y-8"
        >
          {[
            { name: "name", label: "Your Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "arrival", label: "Arrival Date or Month", type: "text" },
          ].map((f) => (
            <div key={f.name}>
              <label className="eyebrow mb-3 block" htmlFor={f.name}>
                {f.label}
              </label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                required={f.name !== "arrival"}
                className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-gold"
              />
            </div>
          ))}
          <div>
            <label className="eyebrow mb-3 block" htmlFor="message">
              Tell me about your stay and work needs
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full resize-none border-b border-border bg-transparent py-3 text-foreground outline-none transition focus:border-gold"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] tracking-[0.3em] uppercase text-background hover:bg-gold-soft transition"
          >
            {sent ? "Opening your mailÃ¢â‚¬Â¦" : "Send Enquiry Ã¢â€ â€™"}
          </button>
        </form>
      </div>
    </section>
  );
}


function BespokeCreatorShowcase() {
  const showcases = [
    {
      badge: "YouTube & Vlog Production",
      title: "Creator Villas with Studio Lighting & Backup Power",
      description:
        "High-aesthetic oceanfront villas in Camps Bay, Clifton, and Llandudno. Pre-equipped with uninterrupted solar/inverter electricity (zero load-shedding downtime), symmetric 100+ Mbps fiber and Starlink backup, floor-to-ceiling Atlantic views, and natural architectural lighting for premium 4K vlog production.",
      perks: ["Zero load-shedding downtime", "Starlink & fiber verified", "Multi-angle architectural framing"],
    },
    {
      badge: "Instagram & Brand Campaigns",
      title: "Cinematic Locations & Drone Flight Permitting",
      description:
        "Tap into 20+ years of film industry scouted inventory. We handle commercial film permits and drone clearances across Chapman's Peak Drive, secluded tidal pools, private Winelands estates, and iconic mountain passes, ensuring legal, stress-free shoots for your brand partnerships.",
      perks: ["Film Cape Town & SANParks clearance", "Chapman's Peak cliffside tracking", "Private vineyard access"],
    },
    {
      badge: "Bespoke VIP Concierge",
      title: "Discreet Chauffeur, Aviation & Lifestyle Access",
      description:
        "Experience Cape Town at the highest tier. Private Mercedes V-Class chauffeur service, helicopter transfers from the V&A Waterfront to Franschhoek, private luxury catamaran sunset charters to Clifton 4th, and direct on-call WhatsApp concierge support with Jardin Roestorff.",
      perks: ["Private V-Class chauffeur", "Helicopter vineyard charters", "24/7 personal WhatsApp liaison"],
    },
  ];

  return (
    <section className="relative border-t border-border bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Bespoke Creator Experiences</span>
          </div>
          <h2 className="font-display text-4xl leading-tight md:text-6xl max-w-4xl">
            Engineered for YouTubers, Influencers &amp; High-Profile Nomads.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Cape Town is the global capital for visual content. We provide the physical spaces,
            legal permissions, high-production logistics, and private lifestyle access you need to produce
            world-class work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {showcases.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between border border-border bg-background p-8 md:p-10 transition duration-300 hover:border-gold/60"
            >
              <div>
                <span className="inline-block border border-gold/40 px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-gold font-mono mb-6">
                  {card.badge}
                </span>
                <h3 className="font-display text-2xl leading-snug text-foreground md:text-3xl mb-4">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-8">
                  {card.description}
                </p>
              </div>
              <ul className="space-y-3 border-t border-border pt-6 text-xs text-foreground font-mono">
                {card.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreatorFAQ() {
  const faqs = [
    {
      q: "What bespoke experiences do you curate for YouTubers and Instagram influencers?",
      a: "We curate custom high-production stays combining luxury architectural villas (with solar and Starlink), drone and filming permits for iconic Cape Town landmarks, private helicopter wine tours in Franschhoek, luxury catamaran charters, and private chauffeur transport in Mercedes V-Class vehicles.",
    },
    {
      q: "Can you assist with commercial drone permits and film permits in Cape Town?",
      a: "Yes. Leveraging our 20+ years of film industry location scouting and production management in South Africa, we handle all municipal clearances with Film Cape Town and SANParks (Table Mountain National Park) for drone flying, commercial brand shoots, and YouTube content.",
    },
    {
      q: "How do you guarantee reliable power and high-speed internet during load-shedding?",
      a: "Every villa and apartment we recommend is personally inspected and pre-screened for battery inverter or solar power systems to ensure zero power interruption, alongside symmetric high-speed fiber or verified Starlink setups with 100+ Mbps upload speeds for effortless 4K streaming and file transfers.",
    },
    {
      q: "Can you provide local camera crew, sound operators, or drone pilots?",
      a: "Yes. Through our film production division (SA Locations), we connect you directly with vetted local camera operators (RED/Sony FX systems), certified drone pilots, gimbal techs, and video editors based in Cape Town.",
    },
    {
      q: "How does the concierge onboarding process work before I land?",
      a: "You share your dates, work requirements, equipment needs, and lifestyle preferences. We curate a personalized shortlist of villas, transport, and custom experiences, and coordinate your private airport greeting and setup so you hit the ground running.",
    },
  ];

  return (
    <section className="relative border-t border-border bg-background py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Frequently Asked Questions</span>
          </div>
          <h2 className="font-display text-4xl leading-tight md:text-5xl max-w-3xl">
            Everything you need to know about working and creating in Cape Town.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-5xl">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border bg-surface p-8">
              <h3 className="font-display text-xl leading-snug text-foreground mb-3">
                {faq.q}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12">
        <Link to="/" className="flex items-baseline gap-3">
          <span className="font-display text-xl tracking-[0.2em]">SAL</span>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground">
            Salocations Ã‚Â· Cape Town
          </span>
        </Link>
        <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          Ã‚Â© {new Date().getFullYear()} SALocations Ã‚Â· Destination Experience & Marketing
        </p>
      </div>
    </footer>
  );
}




