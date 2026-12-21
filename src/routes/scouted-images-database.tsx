import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HOUSE_LOCATIONS } from "@/data/houseLocations";
import "@/styles/location-presentation.css";

export const Route = createFileRoute("/scouted-images-database")({
  head: () => ({
    meta: [
      { title: "Film & Photography Locations | SALocations Cape Town" },
      {
        name: "description",
        content:
          "Searchable gallery of Cape Town film & photography locations — each residence with its own full-screen presentation, room filters, and technical scouting notes.",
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
  "Cape Winelands / Franschhoek",
] as const;

const FEATURE_FILTERS = [
  "Private Gated Estate",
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

/* Minimal inline SVGs matching 11-oriole stroke weight */
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="sal-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function HeartFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function HouseLocationsDatabase() {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pageLinkCopied, setPageLinkCopied] = useState(false);
  const [favCounts, setFavCounts] = useState<Record<string, number>>({});

  // SSR-safe read of saved photo favourites per house
  useEffect(() => {
    const counts: Record<string, number> = {};
    for (const h of HOUSE_LOCATIONS) {
      try {
        const raw = window.localStorage.getItem(`sal-favs-${h.id}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            counts[h.id] = parsed.length;
          }
        }
      } catch {
        // ignore storage errors
      }
    }
    setFavCounts(counts);
  }, []);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat],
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

  const totalVerifiedPhotos = useMemo(
    () => HOUSE_LOCATIONS.reduce((sum, h) => sum + h.photos.length, 0),
    [],
  );

  const totalSavedAcrossAll = useMemo(
    () => Object.values(favCounts).reduce((sum, c) => sum + c, 0),
    [favCounts],
  );

  const handleCopyHouseLink = async (
    e: React.MouseEvent<HTMLButtonElement>,
    houseId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://www.salocations.com";
    const url = `${origin}/locations/${houseId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setCopiedId(houseId);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === houseId ? null : cur));
    }, 2000);
  };

  const handleCopyPageLink = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : "https://www.salocations.com/scouted-images-database";
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setPageLinkCopied(true);
    window.setTimeout(() => setPageLinkCopied(false), 2200);
  };

  const hasFilters =
    query.trim().length > 0 ||
    selectedRegion !== "All Regions" ||
    selectedFeatures.length > 0;

  return (
    <div className="sal-pres">
      {/* ---- Header (matching 11-oriole) ---- */}
      <header className="sal-header">
        <div className="sal-wrap sal-header-inner">
          <div className="sal-header-left">
            <Link to="/" className="sal-brand" aria-label="SALocations home">
              SALocations
            </Link>
            <span className="sal-header-divider" aria-hidden="true" />
            <span className="sal-back-link" style={{ cursor: "default" }}>
              Film &amp; Photography Locations
            </span>
          </div>

          <div className="sal-header-actions">
            {totalSavedAcrossAll > 0 && (
              <span className="sal-saved-btn sal-hide-mobile" style={{ cursor: "default" }}>
                <HeartFilledIcon />
                <span className="sal-saved-label">Saved</span>
                <span className="sal-count">{totalSavedAcrossAll}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handleCopyPageLink}
              className="sal-pill-outline"
              aria-label="Copy locations directory link"
            >
              {pageLinkCopied ? <CheckIcon /> : <LinkIcon />}
              <span className="sal-copy-page-desktop">
                {pageLinkCopied ? "Link copied" : "Copy Locations Link"}
              </span>
              <span className="sal-copy-page-mobile">
                {pageLinkCopied ? "Copied" : "Copy link"}
              </span>
            </button>
            <a
              href="https://wa.me/27734921998?text=Hi%20Jardin%2C%20I%20would%20like%20to%20enquire%20about%20a%20location%20from%20SA%20Locations%20Film%20%26%20Photography%20Locations."
              target="_blank"
              rel="noopener noreferrer"
              className="sal-pill-btn"
            >
              <MessageIcon />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </header>

      <main className="sal-wrap">
        {/* ---- Hero Heading Row + KPI Strip ---- */}
        <div className="sal-heading" style={{ marginBottom: 24 }}>
          <div className="sal-heading-left">
            <div className="sal-location">
              <PinIcon />
              <span>Western Cape, South Africa</span>
            </div>
            <h1>Film &amp; Photography Locations</h1>
          </div>

          <div className="sal-kpi-strip" aria-label="Locations summary">
            <div className="sal-kpi">
              <span className="sal-kpi-label">Locations</span>
              <span className="sal-kpi-value">{HOUSE_LOCATIONS.length}</span>
            </div>
            <div className="sal-kpi">
              <span className="sal-kpi-label">Verified Assets</span>
              <span className="sal-kpi-value">{totalVerifiedPhotos}</span>
            </div>
            <div className="sal-kpi">
              <span className="sal-kpi-label">Rates</span>
              <span className="sal-kpi-value teal">Location fee: POA</span>
            </div>
          </div>
        </div>

        {/* ---- Search & Filter Panel ---- */}
        <div className="sal-index-controls">
          <div className="sal-index-top-row">
            <div className="sal-search-wrap">
              <SearchIcon />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by suburb, style, or feature (e.g. Clifton, Higgovale, Hout Bay, pool, pond, art)..."
                className="sal-search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="sal-search-clear"
                >
                  <CloseIcon />
                </button>
              )}
            </div>

            <div className="sal-nav" aria-label="Filter by region">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  aria-pressed={selectedRegion === region}
                  onClick={() => setSelectedRegion(region)}
                >
                  {region === "All Regions" ? "All regions" : region}
                </button>
              ))}
            </div>
          </div>

          <div className="sal-filter-row" aria-label="Filter by feature">
            <span className="sal-filter-label">Features</span>
            {FEATURE_FILTERS.map((feat) => (
              <button
                key={feat}
                type="button"
                aria-pressed={selectedFeatures.includes(feat)}
                onClick={() => toggleFeature(feat)}
                className="sal-chip"
              >
                {feat}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="sal-chip"
                style={{
                  marginLeft: "auto",
                  borderColor: "#fbbf24",
                  color: "#fcd34d",
                }}
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* ---- Count Caption ---- */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            margin: "28px 0 20px",
            fontSize: 13,
            color: "#a8a29e",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span>
            Showing <strong style={{ color: "#ffffff" }}>{filteredHouses.length}</strong> of{" "}
            {HOUSE_LOCATIONS.length} film &amp; photography locations
          </span>
          <span>Select any property to open its full-screen presentation</span>
        </div>

        {/* ---- Cards Grid ---- */}
        {filteredHouses.length === 0 ? (
          <div className="sal-empty">
            <p>No locations match those exact filters yet.</p>
            <button type="button" onClick={clearFilters} className="sal-pill-btn">
              Show all locations
            </button>
          </div>
        ) : (
          <div className="sal-card-grid">
            {filteredHouses.map((house) => {
              const savedCount = favCounts[house.id] ?? 0;
              const isCopied = copiedId === house.id;
              return (
                <Link
                  key={house.id}
                  to="/locations/$slug"
                  params={{ slug: house.id }}
                  className="sal-house-card"
                >
                  <div className="sal-house-thumb">
                    <img
                      src={house.heroImage}
                      alt={`${house.name} — ${house.suburb}, Cape Town`}
                      loading="lazy"
                    />
                    <div className="sal-card-overlay-top">
                      <span className="sal-glass-pill">{house.photos.length} photos</span>
                      <button
                        type="button"
                        onClick={(e) => handleCopyHouseLink(e, house.id)}
                        className={`sal-copy-pill${isCopied ? " copied" : ""}`}
                        aria-label={`Copy presentation link for ${house.name}`}
                      >
                        {isCopied ? <CheckIcon /> : <LinkIcon />}
                        <span>{isCopied ? "Copied" : "Copy link"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="sal-house-body">
                    <div className="sal-house-eyebrow">
                      <span>{house.suburb}</span>
                      <span className="sal-house-ref">{house.refCode}</span>
                    </div>
                    <h2 className="sal-house-name">{house.name}</h2>
                    <div className="sal-house-sub">{house.style}</div>
                    <div className="sal-house-meta-row">
                      <span className="sal-house-region">{house.region}</span>
                      {house.features.includes("Private Gated Estate") && (
                        <span className="sal-estate-badge">Private Estate</span>
                      )}
                    </div>

                    <div className="sal-house-foot">
                      <span className="sal-house-cta">
                        Open presentation
                        <ArrowRightIcon />
                      </span>
                      {savedCount > 0 && (
                        <span className="sal-house-fav-note">
                          <HeartFilledIcon />
                          {savedCount} saved
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      {/* ---- Quiet Light Editorial Homeowner CTA & Footer ---- */}
      <section className="sal-dossier" aria-label="List your Cape Town residence">
        <div className="sal-wrap">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <div className="sal-dossier-meta">
                <span>List Your Cape Town Residence</span>
              </div>
              <h2>Own a Distinctive Private Residence in Cape Town?</h2>
              <p className="sal-dossier-summary" style={{ marginBottom: 0 }}>
                SA Locations represents selected private homes strictly for vetted commercial film
                and stills productions — with 100% upfront payment, verified production liability
                insurance, and bespoke property protection protocols.
              </p>
            </div>
            <div className="sal-dossier-actions">
              <a
                href="https://wa.me/27734921998?text=Hi%20Jardin%2C%20I%20would%20like%20to%20list%20my%20property%20with%20SA%20Locations%20Film%20%26%20Photography%20Locations."
                target="_blank"
                rel="noopener noreferrer"
                className="sal-pill-btn"
              >
                <MessageIcon />
                <span>WhatsApp Jardin</span>
              </a>
              <a
                href="mailto:jardin@salocations.com?subject=List%20My%20Property%20%E2%80%94%20SA%20Locations%20Film%20%26%20Photography%20Locations"
                className="sal-pill-outline"
              >
                <MailIcon />
                <span>Email Portfolio</span>
              </a>
            </div>
          </div>

          <div className="sal-dossier-foot">
            <span>
              SA Locations · Jardin Roestorff ({" "}
              <a href="tel:+27734921998">+27 73 492 1998</a> ·{" "}
              <a href="mailto:jardin@salocations.com">jardin@salocations.com</a> )
            </span>
            <span>
              Only owner-authorised residences are published. Dates, rates and access remain
              subject to owner approval.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
