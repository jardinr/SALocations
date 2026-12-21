import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  getHouseBySlug,
  getOrderedPresentationPhotos,
  type HouseLocation,
} from "@/data/houseLocations";
import { downloadLocationZip } from "@/utils/zipDownload";
import "@/styles/location-presentation.css";

const REVIEW_URL = "https://www.salocations.com/review/ermitage-oriole";

export const Route = createFileRoute("/review/ermitage-oriole")({
  head: () => ({
    meta: [
      { title: "Two Private Estate Locations — Franschhoek & Noordhoek | SALocations" },
      {
        name: "description",
        content:
          "Two separate Western Cape private gated estate film & photography locations: Ermitage Lakeview Villa (L'Ermitage Estate, Franschhoek) and 11 Oriole Lake Michelle (Lake Michelle Eco-Estate, Noordhoek).",
      },
      {
        property: "og:title",
        content: "Two Private Estate Locations — Franschhoek & Noordhoek | SALocations",
      },
      {
        property: "og:description",
        content:
          "Two separate Western Cape private gated estate film & photography locations: Ermitage Lakeview Villa (L'Ermitage Estate, Franschhoek) and 11 Oriole Lake Michelle (Lake Michelle Eco-Estate, Noordhoek).",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SALocations" },
      { property: "og:url", content: REVIEW_URL },
      {
        property: "og:image",
        content:
          "https://www.salocations.com/locations/houses/ermitage-franschhoek/01-hero-lakeview-balcony.jpg",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Two Private Estate Locations — Franschhoek & Noordhoek | SALocations",
      },
      {
        name: "twitter:image",
        content:
          "https://www.salocations.com/locations/houses/ermitage-franschhoek/01-hero-lakeview-balcony.jpg",
      },
    ],
    links: [{ rel: "canonical", href: REVIEW_URL }],
  }),
  component: ClientReviewPage,
});

interface GeographicEntry {
  anchorId: string;
  bannerLeft: string;
  bannerEstate: string;
  regionDisplay: string;
  estateDisplay: string;
  house: HouseLocation;
}

/* Minimal inline SVGs matching SALocations presentation system */
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = value;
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
}

function ClientReviewPage() {
  const ermitage = getHouseBySlug("ermitage-franschhoek");
  const oriole = getHouseBySlug("11-oriole");

  const entries: GeographicEntry[] = [];
  if (ermitage) {
    entries.push({
      anchorId: "location-ermitage",
      bannerLeft: "Location 01 · Cape Winelands · Franschhoek",
      bannerEstate: "Private Gated Estate — L'Ermitage Chateau & Villas",
      regionDisplay: "Cape Winelands — Franschhoek",
      estateDisplay: "L'Ermitage Chateau & Villas (Private Gated Estate)",
      house: ermitage,
    });
  }
  if (oriole) {
    entries.push({
      anchorId: "location-oriole",
      bannerLeft: "Location 02 · Southern Peninsula · Noordhoek",
      bannerEstate: "Private Gated Estate — Lake Michelle Eco-Estate",
      regionDisplay: "Southern Peninsula — Noordhoek",
      estateDisplay: "Lake Michelle Eco-Estate (Private Gated Estate)",
      house: oriole,
    });
  }

  const [reviewCopied, setReviewCopied] = useState(false);
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<{ done: number; total: number } | null>(
    null,
  );

  const totalAssets = entries.reduce((sum, e) => sum + e.house.photos.length, 0);

  const handleCopyReview = async () => {
    const url = typeof window !== "undefined" ? window.location.href : REVIEW_URL;
    await copyText(url);
    setReviewCopied(true);
    window.setTimeout(() => setReviewCopied(false), 2200);
  };

  const handleCopyDirect = async (id: string) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://www.salocations.com";
    await copyText(`${origin}/locations/${id}`);
    setCopiedCardId(id);
    window.setTimeout(() => setCopiedCardId((cur) => (cur === id ? null : cur)), 2000);
  };

  const handleDownloadAll = async (house: HouseLocation) => {
    if (downloadingId) return;
    const ordered = getOrderedPresentationPhotos(house);
    setDownloadingId(house.id);
    setDownloadProgress({ done: 0, total: ordered.length });
    try {
      await downloadLocationZip(house, ordered, (done, tot) => {
        setDownloadProgress({ done, total: tot });
      });
    } catch (err) {
      console.error(`Failed to build ZIP for ${house.id}:`, err);
    } finally {
      setDownloadingId(null);
      setDownloadProgress(null);
    }
  };

  const whatsappUrl = `https://wa.me/27734921998?text=${encodeURIComponent(
    `Hi Jardin, I've reviewed the two separate private estate locations (Ermitage Lakeview Villa in Franschhoek & 11 Oriole Lake Michelle in Noordhoek) on ${REVIEW_URL}. Here is my feedback:`,
  )}`;

  const mailtoUrl = `mailto:jardin@salocations.com?subject=${encodeURIComponent(
    "Client Review Feedback — Two Private Estate Locations (Franschhoek & Noordhoek) | SA Locations",
  )}&body=${encodeURIComponent(
    `Hi Jardin,\n\nI have reviewed both separate private estate locations:\n1. Ermitage Lakeview Villa — L'Ermitage Estate, Franschhoek (Cape Winelands)\n2. 11 Oriole Lake Michelle — Lake Michelle Eco-Estate, Noordhoek (Southern Peninsula)\n\nReview link: ${REVIEW_URL}\n\nFeedback / approvals:\n`,
  )}`;

  return (
    <div className="sal-pres">
      {/* ---- Header ---- */}
      <header className="sal-header">
        <div className="sal-wrap sal-header-inner">
          <div className="sal-header-left">
            <Link to="/" className="sal-brand" aria-label="SALocations home">
              SALocations
            </Link>
            <span className="sal-header-divider" aria-hidden="true" />
            <span className="sal-back-link" style={{ cursor: "default" }}>
              Client Website Review
            </span>
          </div>

          <div className="sal-header-actions">
            <Link
              to="/scouted-images-database"
              className="sal-pill-outline sal-hide-mobile"
              style={{ height: 38 }}
            >
              All Locations
            </Link>
            <button type="button" onClick={handleCopyReview} className="sal-pill-btn">
              {reviewCopied ? <CheckIcon /> : <LinkIcon />}
              <span>{reviewCopied ? "Link copied" : "Copy Review Link"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="sal-wrap">
        {/* ---- Hero ---- */}
        <div className="sal-heading" style={{ marginBottom: 34 }}>
          <div className="sal-heading-left">
            <div className="sal-location">
              <PinIcon />
              <span>Western Cape, South Africa · 2 Separate Private Estate Locations</span>
            </div>
            <h1>Two Private Estate Locations</h1>
            <p
              style={{
                marginTop: 14,
                maxWidth: 740,
                fontSize: 15.5,
                lineHeight: 1.65,
                color: "#a8a29e",
                fontWeight: 400,
              }}
            >
              <strong style={{ color: "#f5f5f4", fontWeight: 500 }}>
                Ermitage Lakeview Villa
              </strong>{" "}
              (Cape Winelands · Franschhoek, inside{" "}
              <strong style={{ color: "#f5f5f4", fontWeight: 500 }}>
                L&apos;Ermitage Chateau &amp; Villas Estate
              </strong>
              ) and{" "}
              <strong style={{ color: "#f5f5f4", fontWeight: 500 }}>
                11 Oriole Lake Michelle
              </strong>{" "}
              (Southern Peninsula · Noordhoek, inside{" "}
              <strong style={{ color: "#f5f5f4", fontWeight: 500 }}>
                Lake Michelle Eco-Estate
              </strong>
              ) are two separate, independent geographic locations (~95 km / ~1h15 apart), both set
              within private gated residential estates. Each property has its own full-screen
              gallery, technical notes, direct shareable link, and Download all ZIP archive.
            </p>

            {/* Quick geographic anchor pills */}
            <nav className="sal-review-anchors" aria-label="Jump to location">
              <a href="#location-ermitage" className="sal-review-anchor">
                <PinIcon />
                <span>01 · Cape Winelands (Franschhoek) — Ermitage Lakeview Villa</span>
              </a>
              <a href="#location-oriole" className="sal-review-anchor">
                <PinIcon />
                <span>02 · Southern Peninsula (Noordhoek) — 11 Oriole Lake Michelle</span>
              </a>
            </nav>
          </div>

          <div className="sal-kpi-strip" aria-label="Review summary">
            <div className="sal-kpi">
              <span className="sal-kpi-label">Separate Locations</span>
              <span className="sal-kpi-value">{entries.length}</span>
            </div>
            <div className="sal-kpi">
              <span className="sal-kpi-label">Verified Assets</span>
              <span className="sal-kpi-value">{totalAssets}</span>
            </div>
            <div className="sal-kpi">
              <span className="sal-kpi-label">Rates</span>
              <span className="sal-kpi-value teal">Location fee: POA</span>
            </div>
          </div>
        </div>

        {/* ---- Two Separate Full-Width Geographic Estate Sections ---- */}
        {entries.map((entry) => {
          const { house } = entry;
          const ordered = getOrderedPresentationPhotos(house);
          const strip = ordered.slice(1, 4);
          const isCopied = copiedCardId === house.id;
          const isDownloading = downloadingId === house.id;
          const anotherDownloading = Boolean(downloadingId && !isDownloading);

          return (
            <section
              key={house.id}
              id={entry.anchorId}
              className="sal-geo-section"
              aria-label={`${house.name} — ${entry.regionDisplay}`}
            >
              {/* Explicit Geographic & Estate Banner */}
              <div className="sal-geo-banner">
                <div className="sal-geo-banner-left">
                  <PinIcon />
                  <span>{entry.bannerLeft}</span>
                </div>
                <span className="sal-geo-estate-pill">
                  <ShieldIcon />
                  <span>{entry.bannerEstate}</span>
                </span>
              </div>

              <article
                className="sal-review-split"
                style={{
                  background: "#11151c",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                {/* Left column: Hero image + 3-photo strip */}
                <div style={{ display: "flex", flexDirection: "column", background: "#090b0e" }}>
                  <Link
                    to="/locations/$slug"
                    params={{ slug: house.id }}
                    style={{
                      display: "block",
                      position: "relative",
                      aspectRatio: "16 / 10",
                      overflow: "hidden",
                      background: "#161b24",
                      flex: "1 0 auto",
                    }}
                  >
                    <img
                      src={house.heroImage}
                      alt={`${house.name} — ${house.suburb}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <div className="sal-card-overlay-top">
                      <span className="sal-glass-pill">{house.photos.length} photos</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleCopyDirect(house.id);
                        }}
                        className={`sal-copy-pill${isCopied ? " copied" : ""}`}
                        aria-label={`Copy direct link for ${house.name}`}
                      >
                        {isCopied ? <CheckIcon /> : <LinkIcon />}
                        <span>{isCopied ? "Copied" : "Copy direct link"}</span>
                      </button>
                    </div>
                  </Link>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 4,
                      paddingTop: 4,
                      background: "#090b0e",
                    }}
                  >
                    {strip.map((ph) => (
                      <Link
                        key={ph.url}
                        to="/locations/$slug"
                        params={{ slug: house.id }}
                        style={{
                          display: "block",
                          aspectRatio: "16 / 10",
                          overflow: "hidden",
                          background: "#161b24",
                        }}
                      >
                        <img
                          src={ph.url}
                          alt={ph.caption}
                          loading="lazy"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Right column: Geographic details, estate specs & actions */}
                <div
                  style={{
                    padding: "clamp(22px, 2.6vw, 32px)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div className="sal-house-eyebrow">
                    <span>{house.suburb}</span>
                    <span className="sal-house-ref">{house.refCode}</span>
                  </div>
                  <h2
                    style={{
                      margin: "6px 0 4px",
                      fontSize: "clamp(30px, 2.8vw, 40px)",
                      fontWeight: 400,
                      lineHeight: 1.1,
                      color: "#ffffff",
                    }}
                  >
                    {house.name}
                  </h2>
                  <div style={{ fontSize: 12.5, color: "#a8a29e", marginBottom: 14 }}>
                    {house.style} · {house.scope}
                  </div>
                  <p
                    style={{
                      margin: "0 0 18px",
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: "#d6d3d1",
                      fontWeight: 400,
                    }}
                  >
                    {house.summary}
                  </p>

                  {/* Feature tags */}
                  <div className="sal-feature-tags" style={{ marginBottom: 18 }}>
                    {house.features.slice(0, 7).map((feat) => (
                      <span key={feat} className="sal-feature-tag">
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Geographic & estate specs */}
                  <div className="sal-specs-box" style={{ marginBottom: 22 }}>
                    <div
                      className="sal-spec-row"
                      style={{ gridTemplateColumns: "92px 1fr", padding: "9px 0" }}
                    >
                      <span className="sal-spec-label">Region</span>
                      <span className="sal-spec-value" style={{ fontSize: 13 }}>
                        {entry.regionDisplay}
                      </span>
                    </div>
                    <div
                      className="sal-spec-row"
                      style={{ gridTemplateColumns: "92px 1fr", padding: "9px 0" }}
                    >
                      <span className="sal-spec-label">Estate</span>
                      <span className="sal-spec-value" style={{ fontSize: 13, color: "#fcd34d" }}>
                        {entry.estateDisplay}
                      </span>
                    </div>
                    <div
                      className="sal-spec-row"
                      style={{ gridTemplateColumns: "92px 1fr", padding: "9px 0" }}
                    >
                      <span className="sal-spec-label">Parking</span>
                      <span className="sal-spec-value" style={{ fontSize: 13 }}>
                        {house.specs.parking}
                      </span>
                    </div>
                    <div
                      className="sal-spec-row"
                      style={{ gridTemplateColumns: "92px 1fr", padding: "9px 0" }}
                    >
                      <span className="sal-spec-label">Access</span>
                      <span className="sal-spec-value" style={{ fontSize: 13 }}>
                        {house.specs.access}
                      </span>
                    </div>
                    <div
                      className="sal-spec-row"
                      style={{ gridTemplateColumns: "92px 1fr", padding: "9px 0" }}
                    >
                      <span className="sal-spec-label">Ideal Crew</span>
                      <span className="sal-spec-value" style={{ fontSize: 13 }}>
                        {house.specs.crewSuitability}
                      </span>
                    </div>
                  </div>

                  {/* Actions pinned to bottom */}
                  <div
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 10,
                    }}
                  >
                    <Link
                      to="/locations/$slug"
                      params={{ slug: house.id }}
                      className="sal-pill-btn"
                      style={{ flex: "1 1 200px" }}
                    >
                      <span>Open Full Presentation</span>
                      <ArrowRightIcon />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDownloadAll(house)}
                      disabled={isDownloading || anotherDownloading}
                      className="sal-pill-outline"
                      title={`Download all ${house.photos.length} photos (ZIP)`}
                    >
                      <DownloadIcon />
                      <span>
                        {isDownloading && downloadProgress
                          ? `ZIP ${downloadProgress.done}/${downloadProgress.total}…`
                          : "Download all (ZIP)"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyDirect(house.id)}
                      className="sal-pill-outline"
                    >
                      {isCopied ? <CheckIcon /> : <LinkIcon />}
                      <span>{isCopied ? "Copied" : "Copy link"}</span>
                    </button>
                  </div>
                </div>
              </article>
            </section>
          );
        })}
      </main>

      {/* ---- Client Review Sign-Off Strip ---- */}
      <section className="sal-dossier" aria-label="Client feedback and approval">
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
                <span>Client Review Sign-Off</span>
              </div>
              <h2>Ready to approve or request adjustments?</h2>
              <p className="sal-dossier-summary" style={{ marginBottom: 0 }}>
                Review both separate private estate presentations on desktop and mobile, download
                either full photo set as a ZIP, save preferred hero frames with the heart button,
                and send feedback directly to Jardin Roestorff.
              </p>
            </div>
            <div className="sal-dossier-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sal-pill-btn"
              >
                <MessageIcon />
                <span>Send Feedback via WhatsApp</span>
              </a>
              <a href={mailtoUrl} className="sal-pill-outline">
                <MailIcon />
                <span>Email Feedback</span>
              </a>
              <Link to="/scouted-images-database" className="sal-pill-outline">
                Browse All 11 Locations
              </Link>
            </div>
          </div>

          <div className="sal-dossier-foot">
            <span>
              SA Locations · Jardin Roestorff ({" "}
              <a href="tel:+27734921998">+27 73 492 1998</a> ·{" "}
              <a href="mailto:jardin@salocations.com">jardin@salocations.com</a> )
            </span>
            <span>Film &amp; Photography Locations · Client Review Link</span>
          </div>
        </div>
      </section>
    </div>
  );
}
