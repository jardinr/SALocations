import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HOUSE_LOCATIONS, type HouseLocation } from "@/data/houseLocations";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  CheckCircle2,
  MessageCircle,
  Mail,
  Calendar,
  ArrowLeft,
  Home,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/scouted-images-database")({
  head: () => ({
    meta: [
      { title: "Private House Locations Database | SA Locations Cape Town" },
      {
        name: "description",
        content:
          "Searchable database of represented Cape Town private residences for commercial film and photography productions — curated by SA Locations.",
      },
    ],
  }),
  component: HouseLocationsDatabase,
});

const REGIONS = [
  "All Regions",
  "Clifton / Atlantic Seaboard",
  "City Bowl / Table Mountain",
  "Hout Bay / Peninsula",
  "Northern Suburbs / West Coast",
] as const;

const FEATURE_FILTERS = [
  "Ocean Views",
  "Mountain Views",
  "Pool",
  "Double-Volume Glass",
  "Fine Art Interiors",
  "Forest / Nature Retreat",
  "Rooftop / Terrace",
  "Wide Driveway / Parking",
  "HMU / Green Room",
  "Cinema Room",
  "Koi Pond / Garden",
] as const;

function HouseLocationsDatabase() {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [activeHouse, setActiveHouse] = useState<HouseLocation | null>(null);
  const [photoFilter, setPhotoFilter] = useState<"all" | "hero" | "technical">("all");
  const [photoIndex, setPhotoIndex] = useState(0);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedRegion("All Regions");
    setSelectedFeatures([]);
  };

  const filteredHouses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOUSE_LOCATIONS.filter((house) => {
      if (selectedRegion !== "All Regions" && house.region !== selectedRegion) {
        return false;
      }
      if (
        selectedFeatures.length > 0 &&
        !selectedFeatures.every((f) => house.features.includes(f))
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        house.name,
        house.refCode,
        house.suburb,
        house.region,
        house.style,
        house.summary,
        ...house.features,
        ...house.rooms,
        house.specs.parking,
        house.specs.lighting,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query, selectedRegion, selectedFeatures]);

  const modalPhotos = useMemo(() => {
    if (!activeHouse) return [];
    if (photoFilter === "all") return activeHouse.photos;
    return activeHouse.photos.filter((p) => p.type === photoFilter);
  }, [activeHouse, photoFilter]);

  useEffect(() => {
    if (!activeHouse) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveHouse(null);
      if (e.key === "ArrowRight") {
        setPhotoIndex((i) => (modalPhotos.length ? (i + 1) % modalPhotos.length : 0));
      }
      if (e.key === "ArrowLeft") {
        setPhotoIndex((i) =>
          modalPhotos.length ? (i - 1 + modalPhotos.length) % modalPhotos.length : 0
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeHouse, modalPhotos.length]);

  const openHouse = (house: HouseLocation) => {
    setActiveHouse(house);
    setPhotoFilter("all");
    setPhotoIndex(0);
  };

  const totalVerifiedPhotos = HOUSE_LOCATIONS.reduce(
    (sum, h) => sum + h.photos.length,
    0
  );

  return (
    <main className="min-h-screen bg-[#090B0E] text-stone-100 selection:bg-amber-500/30">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-400 transition hover:text-amber-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              SALocations
            </Link>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span className="hidden text-xs uppercase tracking-[0.2em] text-amber-400/90 sm:inline-block">
              Private House Locations Database
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/27734921998?text=Hi%20Jardin%2C%20I%20would%20like%20to%20enquire%20about%20a%20private%20house%20location%20from%20your%20database."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-amber-300 transition hover:bg-amber-400 hover:text-black"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#11151C] to-[#090B0E]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-amber-300">
                <Home className="h-3 w-3" />
                Represented Private Residences · Scouted Images Database
              </div>
              <h1
                className="text-3xl font-light tracking-wide text-white sm:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Cape Town Private House Locations
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
                Searchable portfolio of owner-authorised private residences represented by{" "}
                <span className="text-stone-200">SA Locations</span> for commercial film and
                photography productions — pairing editorial hero galleries with technical
                production-logistics scouting shots.
              </p>
            </div>

            {/* Compact KPI & Rates Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                  Represented Houses
                </div>
                <div className="mt-1 text-xl font-light text-white">
                  {HOUSE_LOCATIONS.length}
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                  Verified Assets
                </div>
                <div className="mt-1 text-xl font-light text-white">
                  {totalVerifiedPhotos}
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                  Scouting & Recces
                </div>
                <div className="mt-1 text-sm font-medium text-amber-300">
                  ZAR 5,000 / day
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                  Location Management
                </div>
                <div className="mt-1 text-sm font-medium text-amber-300">
                  ZAR 5,500 / day
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search houses by suburb, style, or feature (e.g. Clifton, Higgovale, Hout Bay, Plattekloof, pool, pond, art, rooftop)..."
                  className="w-full rounded-lg border border-white/10 bg-[#0B0E13] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-stone-500 focus:border-amber-400/60 focus:outline-none"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Region Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-lg px-3.5 py-2 text-xs uppercase tracking-[0.14em] transition ${
                      selectedRegion === region
                        ? "bg-amber-400 font-medium text-black"
                        : "border border-white/10 bg-[#0B0E13] text-stone-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Filter Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-stone-500">
                <SlidersHorizontal className="h-3 w-3" />
                Features:
              </span>
              {FEATURE_FILTERS.map((feat) => {
                const active = selectedFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    onClick={() => toggleFeature(feat)}
                    className={`rounded-full px-3 py-1 text-xs transition ${
                      active
                        ? "border border-amber-400 bg-amber-400/20 text-amber-200"
                        : "border border-white/10 bg-white/[0.02] text-stone-400 hover:border-white/25 hover:text-stone-200"
                    }`}
                  >
                    {feat}
                  </button>
                );
              })}
              {(query || selectedRegion !== "All Regions" || selectedFeatures.length > 0) && (
                <button
                  onClick={clearFilters}
                  className="ml-auto text-xs text-amber-400 underline underline-offset-4 hover:text-amber-300"
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* House Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
            Showing <span className="text-white">{filteredHouses.length}</span> of{" "}
            {HOUSE_LOCATIONS.length} Represented Residences
          </p>
          <p className="hidden text-xs text-stone-500 sm:block">
            Click any residence to inspect full gallery, technical load-in specs & booking inquiry
          </p>
        </div>

        {filteredHouses.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-12 text-center">
            <p className="text-base text-stone-300">
              No represented houses match those exact filters yet.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 rounded-full bg-amber-400 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-black hover:bg-amber-300"
            >
              Show All Houses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {filteredHouses.map((house) => (
              <article
                key={house.id}
                onClick={() => openHouse(house)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#11151C] transition duration-300 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-900/10"
              >
                {/* Hero Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={house.heroImage}
                    alt={`${house.name} — ${house.suburb}, Cape Town`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300 backdrop-blur">
                      <CheckCircle2 className="h-3 w-3" />
                      Scouted Images Database
                    </span>
                    <span className="rounded-full bg-black/75 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-stone-200 backdrop-blur">
                      {house.refCode}
                    </span>
                  </div>

                  {/* Photo Count */}
                  <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[11px] text-stone-200 backdrop-blur">
                    <Camera className="h-3.5 w-3.5 text-amber-300" />
                    {house.photos.length} Photos
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      {house.suburb} · {house.region}
                    </div>
                    <h2
                      className="mt-1 text-2xl font-light text-white sm:text-3xl"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {house.name}
                    </h2>
                    <p className="text-xs text-stone-300">{house.style}</p>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6">
                  <p className="line-clamp-3 text-sm leading-relaxed text-stone-400">
                    {house.summary}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {house.features.slice(0, 6).map((f) => (
                      <span
                        key={f}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-stone-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Mini Thumbnail Strip Preview */}
                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {house.photos.slice(1, 5).map((ph) => (
                      <div
                        key={ph.url}
                        className="aspect-[16/10] overflow-hidden rounded-md bg-black/60"
                      >
                        <img
                          src={ph.url}
                          alt={ph.caption}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-85 transition group-hover:opacity-100"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Footer CTA */}
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-stone-400">
                      {house.representation}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-amber-300 group-hover:text-amber-200">
                      Open Full Dossier
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Homeowner Representation CTA */}
        <div className="mt-16 rounded-2xl border border-amber-400/20 bg-gradient-to-r from-[#141923] via-[#11151C] to-[#141923] p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                List Your Cape Town Residence
              </div>
              <h3
                className="mt-2 text-2xl font-light text-white sm:text-3xl"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Own a Distinctive Private Residence in Cape Town?
              </h3>
              <p className="mt-2 text-sm text-stone-400">
                SA Locations represents selected private homes strictly for vetted commercial film
                and stills productions — with 100% upfront payment, verified production liability
                insurance, and bespoke property protection protocols.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/27734921998?text=Hi%20Jardin%2C%20I%20would%20like%20to%20list%20my%20private%20house%20on%20the%20SA%20Locations%20House%20Database."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-black transition hover:bg-amber-300"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Jardin
              </a>
              <a
                href="mailto:jardin@salocations.com?subject=List%20My%20Property%20%E2%80%94%20SA%20Locations%20House%20Database"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition hover:border-amber-400 hover:text-amber-300"
              >
                <Mail className="h-4 w-4" />
                Email Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-stone-500">
        <p className="text-stone-300">
          SA Locations · Jardin Roestorff (+27 73 492 1998 · jardin@salocations.com)
        </p>
        <p className="mt-1">
          Only owner-authorised private residences are published in this database. All shoot dates,
          rates, and crew access remain strictly subject to owner approval.
        </p>
      </footer>

      {/* Cinema Dossier & Gallery Lightbox Modal */}
      {activeHouse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveHouse(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0E1218]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-amber-300">
                  <span>{activeHouse.refCode}</span>
                  <span>·</span>
                  <span>{activeHouse.suburb}, Cape Town</span>
                  <span className="hidden sm:inline">· Scouted Images Database</span>
                </div>
                <h2
                  className="text-2xl font-light text-white"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {activeHouse.name}
                </h2>
              </div>
              <button
                onClick={() => setActiveHouse(null)}
                aria-label="Close modal"
                className="rounded-full border border-white/15 p-2 text-stone-300 transition hover:border-white hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* Left: Photo Viewer + Filmstrip */}
              <div className="flex flex-col bg-black p-4 lg:col-span-8">
                {/* Photo Filter Toggle */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {(
                      [
                        ["all", `All Photos (${activeHouse.photos.length})`],
                        [
                          "hero",
                          `Hero Gallery (${activeHouse.photos.filter((p) => p.type === "hero").length})`,
                        ],
                        [
                          "technical",
                          `Technical & Logistics (${activeHouse.photos.filter((p) => p.type === "technical").length})`,
                        ],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setPhotoFilter(key);
                          setPhotoIndex(0);
                        }}
                        className={`rounded-md px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition ${
                          photoFilter === key
                            ? "bg-amber-400 font-medium text-black"
                            : "bg-white/10 text-stone-300 hover:bg-white/20"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-stone-400">
                    {modalPhotos.length ? `${photoIndex + 1} / ${modalPhotos.length}` : "0 / 0"}
                  </span>
                </div>

                {/* Main Image Frame */}
                {modalPhotos[photoIndex] && (
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-zinc-950">
                    <img
                      src={modalPhotos[photoIndex].url}
                      alt={modalPhotos[photoIndex].caption}
                      className="h-full w-full object-contain"
                    />
                    {modalPhotos.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setPhotoIndex(
                              (i) => (i - 1 + modalPhotos.length) % modalPhotos.length
                            )
                          }
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white backdrop-blur transition hover:bg-amber-400 hover:text-black"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => setPhotoIndex((i) => (i + 1) % modalPhotos.length)}
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white backdrop-blur transition hover:bg-amber-400 hover:text-black"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-4 py-3">
                      <p className="text-xs text-stone-100">
                        {modalPhotos[photoIndex].caption}
                      </p>
                    </div>
                  </div>
                )}

                {/* Thumbnail Filmstrip */}
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {modalPhotos.map((ph, idx) => (
                    <button
                      key={ph.url}
                      onClick={() => setPhotoIndex(idx)}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded border-2 transition ${
                        idx === photoIndex
                          ? "border-amber-400 opacity-100"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img
                        src={ph.url}
                        alt={ph.caption}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Technical Production Dossier & Booking CTAs */}
              <div className="flex flex-col justify-between border-t border-white/10 p-5 lg:col-span-4 lg:border-l lg:border-t-0">
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-amber-300">
                      Production Overview
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-300">
                      {activeHouse.summary}
                    </p>
                  </div>

                  <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-xs">
                    <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300">
                      Technical Scouting Specs
                    </div>
                    <div>
                      <span className="text-stone-500">Spaces: </span>
                      <span className="text-stone-200">{activeHouse.specs.bedrooms}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Parking: </span>
                      <span className="text-stone-200">{activeHouse.specs.parking}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Access: </span>
                      <span className="text-stone-200">{activeHouse.specs.access}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Lighting: </span>
                      <span className="text-stone-200">{activeHouse.specs.lighting}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Ideal Crew: </span>
                      <span className="text-stone-200">{activeHouse.specs.crewSuitability}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Protocol: </span>
                      <span className="text-stone-200">{activeHouse.specs.specialNotes}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                      Key Shoot Spaces
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-stone-300">
                      {activeHouse.rooms.map((rm) => (
                        <li key={rm} className="flex items-start gap-1.5">
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                          <span>{rm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                  <a
                    href={`https://wa.me/27734921998?text=${encodeURIComponent(
                      `Hi Jardin, I'd like to check availability & rates for ${activeHouse.name} (${activeHouse.refCode}, ${activeHouse.suburb}) from the SA Locations House Database.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-amber-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Availability Check
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`mailto:jardin@salocations.com?subject=${encodeURIComponent(
                        `Location Enquiry: ${activeHouse.name} (${activeHouse.refCode})`
                      )}`}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-stone-200 transition hover:border-amber-400 hover:text-amber-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Email Brief
                    </a>
                    <a
                      href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                        `Location Recce: ${activeHouse.name} (${activeHouse.suburb})`
                      )}&details=${encodeURIComponent(
                        `Technical recce request via SA Locations (Jardin Roestorff, +27 73 492 1998) for ${activeHouse.name} (${activeHouse.refCode}).`
                      )}&location=${encodeURIComponent(
                        `${activeHouse.suburb}, Cape Town`
                      )}&add=jardin@salocations.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-stone-200 transition hover:border-amber-400 hover:text-amber-300"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Book Recce
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
