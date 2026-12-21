import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Compass,
  FileText,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";

interface SiteNavProps {
  isHome?: boolean;
}

export function SiteNav({ isHome = false }: SiteNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"experiences" | "services" | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerExpOpen, setDrawerExpOpen] = useState(true);
  const [mobileSheet, setMobileSheet] = useState<"experiences" | "enquire" | null>(null);

  const hashHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
        setMobileSheet(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!drawerOpen && !mobileSheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, mobileSheet]);

  const closeAll = () => {
    setOpenMenu(null);
    setDrawerOpen(false);
    setMobileSheet(null);
  };

  return (
    <>
      {/* ---- Top Navigation Bar ---- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-md bg-background/80 border-b border-border"
            : "bg-gradient-to-b from-background/80 via-background/40 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-12 md:py-5">
          {/* Brand + Hout Bay Base */}
          <Link to="/" onClick={closeAll} className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.18em] text-foreground md:text-2xl">
              SALocations
            </span>
            <span className="mt-1 text-[9px] tracking-[0.26em] text-gold uppercase md:text-[10px]">
              Hout Bay · Cape Town
            </span>
          </Link>

          {/* Streamlined 5-Item Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-xs tracking-[0.18em] uppercase text-muted-foreground lg:flex"
          >
            <Link to="/scouted-images-database" className="hover:text-foreground transition">
              Locations
            </Link>

            {/* Experiences Dropdown (includes Antarctica & Nomad) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("experiences")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "experiences" ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openMenu === "experiences"}
                onClick={() =>
                  setOpenMenu((cur) => (cur === "experiences" ? null : "experiences"))
                }
                className="inline-flex items-center gap-1.5 uppercase hover:text-foreground transition cursor-pointer"
              >
                <span>Experiences</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "experiences" ? "rotate-180 text-gold" : ""
                  }`}
                />
              </button>

              {openMenu === "experiences" && (
                <div className="absolute left-0 top-full pt-3 w-72 z-50">
                  <div className="rounded-xl border border-border bg-[#0d1117]/95 backdrop-blur-md p-2 shadow-2xl normal-case tracking-normal">
                    <a
                      href={hashHref("experiences")}
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                        Luxury South Africa
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Cape Town, Winelands, Safari &amp; Cornellskop
                      </div>
                    </a>
                    <a
                      href={hashHref("antarctic")}
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">
                          Antarctica Expeditions
                        </span>
                        <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                          Expedition
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Emperor penguins, South Pole &amp; Ultima Camp
                      </div>
                    </a>
                    <Link
                      to="/digital-nomad-concierge-cape-town"
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                        Digital Nomad &amp; Creator
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Creator villas, Starlink &amp; drone permits
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown (includes Drone Reel & Event Planning) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "services" ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                onClick={() => setOpenMenu((cur) => (cur === "services" ? null : "services"))}
                className="inline-flex items-center gap-1.5 uppercase hover:text-foreground transition cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "services" ? "rotate-180 text-gold" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div className="absolute left-0 top-full pt-3 w-72 z-50">
                  <div className="rounded-xl border border-border bg-[#0d1117]/95 backdrop-blur-md p-2 shadow-2xl normal-case tracking-normal">
                    <a
                      href={hashHref("services")}
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                        All Services &amp; Production Support
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Scouting, permits, logistics, concierge &amp; property
                      </div>
                    </a>
                    <a
                      href={hashHref("drone-showcase")}
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                        Drone Reel
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        4K aerial location showcases
                      </div>
                    </a>
                    <Link
                      to="/event-planning"
                      onClick={closeAll}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-white/5 transition"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                        Event Planning
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Venues, marketing &amp; event coverage
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/pricelist" className="hover:text-foreground transition">
              Pricelist
            </Link>

            <a href={hashHref("contact")} className="hover:text-foreground transition">
              Contact
            </a>
          </nav>

          {/* Desktop Plain Enquire Button (no arrows or extra symbols) */}
          <a
            href={hashHref("contact")}
            className="hidden items-center justify-center rounded-full border border-gold/60 px-5 py-2 text-[11px] font-medium tracking-[0.24em] uppercase text-gold hover:bg-gold hover:text-background transition lg:inline-flex"
          >
            Enquire
          </a>

          {/* Option A Mobile Minimal Menu Button */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => {
              setMobileSheet(null);
              setDrawerOpen(true);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-background/60 text-foreground backdrop-blur-md hover:border-gold hover:text-gold transition lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* ---- Option A Sticky Bottom Quick-Dock (Mobile < lg) ---- */}
      <nav
        aria-label="Mobile quick shortcuts"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#090b0e]/95 backdrop-blur-md px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden"
      >
        <div className="grid grid-cols-4 gap-1">
          <Link
            to="/scouted-images-database"
            onClick={closeAll}
            className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-stone-200 hover:bg-white/5 transition"
          >
            <MapPin className="h-[18px] w-[18px] text-gold" />
            <span className="text-[11px] font-medium leading-none">Locations</span>
          </Link>

          <button
            type="button"
            aria-expanded={mobileSheet === "experiences"}
            onClick={() => {
              setDrawerOpen(false);
              setMobileSheet((cur) => (cur === "experiences" ? null : "experiences"));
            }}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition cursor-pointer ${
              mobileSheet === "experiences"
                ? "bg-white/10 text-gold-soft"
                : "text-stone-200 hover:bg-white/5"
            }`}
          >
            <Compass className="h-[18px] w-[18px] text-gold" />
            <span className="text-[11px] font-medium leading-none">Experiences</span>
          </button>

          <Link
            to="/pricelist"
            onClick={closeAll}
            className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-stone-200 hover:bg-white/5 transition"
          >
            <FileText className="h-[18px] w-[18px] text-gold" />
            <span className="text-[11px] font-medium leading-none">Pricelist</span>
          </Link>

          <button
            type="button"
            aria-expanded={mobileSheet === "enquire"}
            onClick={() => {
              setDrawerOpen(false);
              setMobileSheet((cur) => (cur === "enquire" ? null : "enquire"));
            }}
            className="flex flex-col items-center justify-center gap-1 rounded-xl bg-gold py-1.5 text-background hover:bg-gold-soft transition cursor-pointer"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
            <span className="text-[11px] font-bold leading-none">Enquire</span>
          </button>
        </div>
      </nav>

      {/* ---- Mobile Quick Sheets (Experiences & Enquire) ---- */}
      {mobileSheet && (
        <div
          className="fixed inset-0 z-[60] flex flex-col justify-end bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSheet(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={mobileSheet === "experiences" ? "Experiences menu" : "Enquire and contact"}
            className="rounded-t-2xl border-t border-white/15 bg-[#11151c] pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pt-5 pb-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {mobileSheet === "experiences" ? "Experiences" : "Direct Concierge"}
                </div>
                <div className="mt-0.5 font-display text-2xl text-foreground">
                  {mobileSheet === "experiences" ? "Curated Journeys" : "Speak With Jardin"}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close panel"
                onClick={() => setMobileSheet(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-foreground hover:border-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mobileSheet === "experiences" ? (
              <div className="space-y-2.5 px-5 pt-4">
                <a
                  href={hashHref("antarctic")}
                  onClick={closeAll}
                  className="block rounded-xl border border-gold/40 bg-gold/10 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                      Antarctica Expeditions
                    </span>
                    <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold text-gold-soft">
                      POA
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    Emperor Penguins, South Pole &amp; Ultima Camp
                  </div>
                </a>

                <a
                  href={hashHref("experiences")}
                  onClick={closeAll}
                  className="block rounded-xl border border-white/10 bg-background p-3.5"
                >
                  <div className="text-sm font-medium text-foreground">
                    Luxury Cape Town &amp; Winelands
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Private villas, helicopters, yachts &amp; safaris
                  </div>
                </a>

                <Link
                  to="/digital-nomad-concierge-cape-town"
                  onClick={closeAll}
                  className="block rounded-xl border border-white/10 bg-background p-3.5"
                >
                  <div className="text-sm font-medium text-foreground">
                    Digital Nomad &amp; Creator Concierge
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Solar &amp; Starlink villas, permits &amp; logistics
                  </div>
                </Link>

                <a
                  href={hashHref("drone-showcase")}
                  onClick={closeAll}
                  className="block rounded-xl border border-white/10 bg-background p-3.5"
                >
                  <div className="text-sm font-medium text-foreground">Drone Reel</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    4K aerial showcases across the Western Cape
                  </div>
                </a>
              </div>
            ) : (
              <div className="space-y-3 px-5 pt-4">
                <div className="rounded-xl border border-gold/30 bg-gold/10 p-3.5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Operating Base
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-foreground">
                    Hout Bay, Cape Town, South Africa
                  </div>
                </div>

                <a
                  href="https://wa.me/27734921998?text=Hi%20Jardin%2C%20I%20would%20like%20to%20enquire%20about%20SA%20Locations%20services%20and%20availability."
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeAll}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 text-xs font-bold uppercase tracking-[0.18em] text-background"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp +27 73 492 1998</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="mailto:jardin@salocations.com?subject=SALocations%20Enquiry"
                    onClick={closeAll}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-xs font-medium text-foreground"
                  >
                    <Mail className="h-4 w-4 text-gold" />
                    <span>Email</span>
                  </a>
                  <a
                    href="tel:+27734921998"
                    onClick={closeAll}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-xs font-medium text-foreground"
                  >
                    <Phone className="h-4 w-4 text-gold" />
                    <span>Call Direct</span>
                  </a>
                </div>

                <a
                  href={hashHref("contact")}
                  onClick={closeAll}
                  className="block pt-1 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground underline hover:text-gold"
                >
                  Open Enquiry Form
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---- Full-Screen Mobile Editorial Menu Drawer ---- */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-[70] flex flex-col bg-[#090b0e] text-foreground lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-[0.18em]">SALocations</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.26em] text-gold">
                Hout Bay · Cape Town
              </span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-foreground hover:border-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-1">
            <Link
              to="/scouted-images-database"
              onClick={closeAll}
              className="block border-b border-white/10 py-4"
            >
              <div className="font-display text-2xl">Locations</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                11 Film &amp; Photography Residences
              </div>
            </Link>

            <div className="border-b border-white/10">
              <button
                type="button"
                aria-expanded={drawerExpOpen}
                onClick={() => setDrawerExpOpen((o) => !o)}
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <div>
                  <div className="font-display text-2xl">Experiences</div>
                  <div className="mt-0.5 text-xs text-gold-soft">
                    Includes Antarctica &amp; Digital Nomad
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-gold transition-transform ${
                    drawerExpOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {drawerExpOpen && (
                <div className="mb-4 ml-1 space-y-2 border-l border-gold/40 pl-4">
                  <a
                    href={hashHref("antarctic")}
                    onClick={closeAll}
                    className="block py-1.5 text-sm font-medium text-gold-soft"
                  >
                    Antarctica Expeditions
                  </a>
                  <a
                    href={hashHref("experiences")}
                    onClick={closeAll}
                    className="block py-1.5 text-sm text-stone-300"
                  >
                    Luxury Cape Town &amp; Winelands
                  </a>
                  <Link
                    to="/digital-nomad-concierge-cape-town"
                    onClick={closeAll}
                    className="block py-1.5 text-sm text-stone-300"
                  >
                    Digital Nomad &amp; Creator Concierge
                  </Link>
                </div>
              )}
            </div>

            <div className="border-b border-white/10 py-4 space-y-2">
              <a href={hashHref("services")} onClick={closeAll} className="block">
                <div className="font-display text-2xl">Services</div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  Production Support, Concierge &amp; Property
                </div>
              </a>
              <div className="flex flex-wrap gap-3 pt-1 text-xs uppercase tracking-[0.14em] text-gold-soft">
                <a href={hashHref("drone-showcase")} onClick={closeAll} className="underline">
                  Drone Reel
                </a>
                <Link to="/event-planning" onClick={closeAll} className="underline">
                  Event Planning
                </Link>
              </div>
            </div>

            <Link
              to="/pricelist"
              onClick={closeAll}
              className="block border-b border-white/10 py-4"
            >
              <div className="font-display text-2xl">Pricelist</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                All services are POA · Request rate card
              </div>
            </Link>

            <a href={hashHref("contact")} onClick={closeAll} className="block py-4">
              <div className="font-display text-2xl">Contact</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Base: Hout Bay, Cape Town, South Africa
              </div>
            </a>
          </div>

          <div className="border-t border-white/10 bg-[#0d1117] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <a
              href="https://wa.me/27734921998"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-gold py-3 text-xs font-bold uppercase tracking-[0.2em] text-background"
            >
              Enquire via WhatsApp
            </a>
            <p className="mt-2.5 text-center text-xs text-muted-foreground">
              Base: Hout Bay, Cape Town · +27 73 492 1998
            </p>
          </div>
        </div>
      )}
    </>
  );
}
