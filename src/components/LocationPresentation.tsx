import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PHOTO_CATEGORIES,
  getOrderedPresentationPhotos,
  type HouseLocation,
  type HousePhoto,
} from "@/data/houseLocations";
import { downloadLocationZip } from "@/utils/zipDownload";
import "@/styles/location-presentation.css";

/* ---- Exact 11-oriole style minimal inline SVG icons (stroke-width 1.65) ---- */
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <polygon points="6,4 20,12 6,20" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function GridLargeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </svg>
  );
}

function GridSmallIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <rect x="3" y="3" width="4.8" height="4.8" rx="1" />
      <rect x="9.6" y="3" width="4.8" height="4.8" rx="1" />
      <rect x="16.2" y="3" width="4.8" height="4.8" rx="1" />
      <rect x="3" y="9.6" width="4.8" height="4.8" rx="1" />
      <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1" />
      <rect x="16.2" y="9.6" width="4.8" height="4.8" rx="1" />
      <rect x="3" y="16.2" width="4.8" height="4.8" rx="1" />
      <rect x="9.6" y="16.2" width="4.8" height="4.8" rx="1" />
      <rect x="16.2" y="16.2" width="4.8" height="4.8" rx="1" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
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

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

const pad2 = (n: number) => String(n).padStart(2, "0");

interface LocationPresentationProps {
  house: HouseLocation;
}

export function LocationPresentation({ house }: LocationPresentationProps) {
  const orderedPhotos = useMemo(() => getOrderedPresentationPhotos(house), [house]);
  const total = orderedPhotos.length;
  const storageKey = `sal-favs-${house.id}`;

  const [featureIndex, setFeatureIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<string>("All photos");
  const [compact, setCompact] = useState(false);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [linkCopied, setLinkCopied] = useState(false);
  const [downloadState, setDownloadState] = useState<{
    active: boolean;
    done: number;
    total: number;
  } | null>(null);

  // Lightbox state
  const [viewerList, setViewerList] = useState<HousePhoto[] | null>(null);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const toolbarRef = useRef<HTMLDivElement>(null);
  const featureTouchStartX = useRef<number | null>(null);
  const viewerTouchStartX = useRef<number | null>(null);

  // Reset state if route slug changes
  useEffect(() => {
    setFeatureIndex(0);
    setActiveFilter("All photos");
    setViewerList(null);
    setIsPlaying(false);
    setLinkCopied(false);
    setDownloadState(null);
  }, [house.id]);

  // SSR-safe localStorage hydration
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const validUrls = new Set(orderedPhotos.map((p) => p.url));
          setFavourites(parsed.filter((u): u is string => typeof u === "string" && validUrls.has(u)));
          return;
        }
      }
      setFavourites([]);
    } catch {
      setFavourites([]);
    }
  }, [storageKey, orderedPhotos]);

  const toggleFavourite = useCallback(
    (url: string) => {
      setFavourites((prev) => {
        const next = prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url];
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore storage quota / privacy mode errors
        }
        return next;
      });
    },
    [storageKey],
  );

  // Dynamic category tabs matching 11-oriole (only categories with >= 1 photo)
  const filterTabs = useMemo(() => {
    const presentCats = PHOTO_CATEGORIES.filter((cat) =>
      orderedPhotos.some((p) => p.category === cat),
    );
    return ["All photos", ...presentCats, "Favourites"];
  }, [orderedPhotos]);

  // Active grid selection (offset All photos by 3 so hero bento shots move after body photos,
  // while keeping technical/driveway exterior shots as the very last photos)
  const selection = useMemo(() => {
    if (activeFilter === "All photos") {
      if (orderedPhotos.length <= 3) return orderedPhotos;
      const top3 = orderedPhotos.slice(0, 3);
      const restHero = orderedPhotos.slice(3).filter((p) => p.type !== "technical");
      const restTech = orderedPhotos.slice(3).filter((p) => p.type === "technical");
      return [...restHero, ...top3, ...restTech];
    }
    if (activeFilter === "Favourites") {
      return orderedPhotos.filter((p) => favourites.includes(p.url));
    }
    return orderedPhotos.filter((p) => p.category === activeFilter);
  }, [activeFilter, orderedPhotos, favourites]);

  // Featured 3-photo bento slice
  const featuredPhotos = useMemo(() => {
    if (total === 0) return [];
    const count = Math.min(3, total);
    const items: { photo: HousePhoto; orderedIdx: number }[] = [];
    for (let k = 0; k < count; k++) {
      const idx = (featureIndex + k) % total;
      items.push({ photo: orderedPhotos[idx], orderedIdx: idx });
    }
    return items;
  }, [orderedPhotos, featureIndex, total]);

  const stepFeature = useCallback(
    (delta: number) => {
      if (total === 0) return;
      setFeatureIndex((i) => (i + delta + total) % total);
    },
    [total],
  );

  const openViewer = useCallback((list: HousePhoto[], index: number, autoPlay: boolean) => {
    if (list.length === 0) return;
    setViewerList(list);
    setViewerIndex((index + list.length) % list.length);
    setIsPlaying(autoPlay);
  }, []);

  const closeViewer = useCallback(() => {
    setViewerList(null);
    setIsPlaying(false);
  }, []);

  const viewerLen = viewerList?.length ?? 0;

  const stepViewer = useCallback(
    (delta: number) => {
      if (viewerLen === 0) return;
      setViewerIndex((i) => (i + delta + viewerLen) % viewerLen);
    },
    [viewerLen],
  );

  // Auto-advance slideshow (4500ms, matching 11-oriole)
  useEffect(() => {
    if (!viewerList || !isPlaying || viewerList.length <= 1) return;
    const id = window.setInterval(() => {
      setViewerIndex((i) => (i + 1) % viewerList.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [viewerList, isPlaying]);

  // Body scroll lock while lightbox is open
  useEffect(() => {
    if (!viewerList) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [viewerList]);

  // Keyboard navigation & Ctrl/Cmd+S protection
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (viewerList) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeViewer();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepViewer(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepViewer(1);
        } else if (e.key === " ") {
          e.preventDefault();
          setIsPlaying((p) => !p);
        } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
          e.preventDefault();
        }
      } else if (!inInput) {
        if (e.key === "ArrowLeft") {
          stepFeature(-1);
        } else if (e.key === "ArrowRight") {
          stepFeature(1);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewerList, closeViewer, stepViewer, stepFeature]);

  // Header Favourites button toggles between Favourites and All photos and scrolls toolbar into view
  const handleSavedToggle = () => {
    const next = activeFilter === "Favourites" ? "All photos" : "Favourites";
    setActiveFilter(next);
    window.setTimeout(() => {
      toolbarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  // Prefilled enquiry details including favourited frames if any
  const shortlistedSummary = useMemo(() => {
    if (favourites.length === 0) return "";
    const labels = orderedPhotos
      .map((p, idx) => (favourites.includes(p.url) ? `${pad2(idx + 1)} (${p.caption})` : null))
      .filter(Boolean);
    return `\n\nShortlisted frames (${labels.length}):\n- ${labels.join("\n- ")}`;
  }, [favourites, orderedPhotos]);

  const whatsappUrl = `https://wa.me/27734921998?text=${encodeURIComponent(
    `Hi Jardin, I'd like to check availability & rates for ${house.name} (${house.refCode}, ${house.suburb}).${shortlistedSummary}`,
  )}`;

  const mailtoUrl = `mailto:jardin@salocations.com?subject=${encodeURIComponent(
    `Location Enquiry: ${house.name} (${house.refCode})`,
  )}&body=${encodeURIComponent(
    `Hi Jardin,\n\nI'd like to check shoot availability, access and location fee for ${house.name} (${house.refCode}, ${house.suburb}).${shortlistedSummary}\n\nBest regards,`,
  )}`;

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Location Recce: ${house.name} (${house.suburb})`,
  )}&details=${encodeURIComponent(
    `Technical recce request via SA Locations (Jardin Roestorff, +27 73 492 1998) for ${house.name} (${house.refCode}).${shortlistedSummary}`,
  )}&location=${encodeURIComponent(
    `${house.suburb}, Cape Town, South Africa`,
  )}&add=jardin@salocations.com`;

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `https://www.salocations.com/locations/${house.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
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
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2200);
  };

  const handleDownloadAll = async () => {
    if (downloadState?.active) return;
    setDownloadState({ active: true, done: 0, total });
    try {
      await downloadLocationZip(house, orderedPhotos, (done, tot) => {
        setDownloadState({ active: true, done, total: tot });
      });
    } catch (err) {
      console.error("Failed to build location ZIP download:", err);
    } finally {
      setDownloadState(null);
    }
  };

  const activeViewerPhoto = viewerList ? viewerList[viewerIndex] : null;

  return (
    <div className="sal-pres">
      {/* ---- Header (84px desktop / 68px mobile, NOT sticky) ---- */}
      <header className="sal-header">
        <div className="sal-wrap sal-header-inner">
          <div className="sal-header-left">
            <Link to="/" className="sal-brand" aria-label="SALocations home">
              SALocations
            </Link>
            <span className="sal-header-divider" aria-hidden="true" />
            <Link to="/scouted-images-database" className="sal-back-link">
              Film &amp; Photography Locations
            </Link>
          </div>

          <div className="sal-header-actions">
            <button
              type="button"
              id="sal-saved"
              className="sal-saved-btn"
              aria-pressed={activeFilter === "Favourites"}
              onClick={handleSavedToggle}
              aria-label={`Favourites (${favourites.length})`}
            >
              <HeartIcon />
              <span className="sal-saved-label">Favourites</span>
              <span className="sal-count">{favourites.length}</span>
            </button>

            <button
              type="button"
              className="sal-download-btn"
              onClick={handleDownloadAll}
              disabled={Boolean(downloadState?.active)}
              title={`Download all ${total} photos (ZIP)`}
              aria-label={
                downloadState?.active
                  ? `Preparing ZIP ${downloadState.done} of ${downloadState.total}`
                  : `Download all ${total} photos`
              }
            >
              <DownloadIcon />
              <span className={downloadState?.active ? "sal-download-progress" : "sal-download-label"}>
                {downloadState?.active ? `${downloadState.done}/${downloadState.total}` : "Download all"}
              </span>
            </button>

            <button
              type="button"
              id="sal-show"
              className="sal-pill-btn"
              onClick={() => openViewer(orderedPhotos, featureIndex, true)}
            >
              <PlayIcon />
              <span>Slideshow</span>
            </button>
          </div>
        </div>
      </header>

      <main className="sal-wrap">
        {/* ---- Hero Heading Row + Desktop Counter/Carousel Controls ---- */}
        <div className="sal-heading">
          <div className="sal-heading-left">
            <div className="sal-location">
              <PinIcon />
              <span>{house.suburb} · {house.region}, Western Cape</span>
            </div>
            <h1>{house.name}</h1>
          </div>

          <div className="sal-controls" aria-label="Featured photographs controls">
            <div className="sal-counter">
              <span className="sal-num">{pad2(featureIndex + 1)}</span>
              <span className="sal-line" aria-hidden="true" />
              <span className="sal-total">{pad2(total)}</span>
            </div>
            <button
              type="button"
              className="sal-circle-btn"
              aria-label="Previous featured photograph"
              onClick={() => stepFeature(-1)}
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="sal-circle-btn"
              aria-label="Next featured photograph"
              onClick={() => stepFeature(1)}
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        {/* ---- Featured 3-Photo Asymmetric Bento Showcase ---- */}
        <section
          aria-label="Featured photographs"
          className="sal-feature-wrap"
          onTouchStart={(e) => {
            featureTouchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = featureTouchStartX.current;
            const end = e.changedTouches[0]?.clientX ?? null;
            featureTouchStartX.current = null;
            if (start !== null && end !== null && Math.abs(end - start) > 50) {
              stepFeature(end < start ? 1 : -1);
            }
          }}
        >
          <div className="sal-feature">
            {featuredPhotos.map(({ photo, orderedIdx }, slot) => {
              const saved = favourites.includes(photo.url);
              return (
                <div
                  key={`${slot}-${photo.url}`}
                  className="sal-tile"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <button
                    type="button"
                    className="sal-open"
                    aria-label={`View ${photo.caption}`}
                    onClick={() => openViewer(orderedPhotos, orderedIdx, false)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      draggable={false}
                      loading={slot === 0 ? "eager" : "lazy"}
                    />
                  </button>

                  <button
                    type="button"
                    className="sal-like"
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${photo.caption} from favourites` : `Favourite ${photo.caption}`}
                    onClick={() => toggleFavourite(photo.url)}
                  >
                    <HeartIcon />
                  </button>

                  {slot === 0 && (
                    <div className="sal-controls-mobile">
                      <button
                        type="button"
                        className="sal-circle-btn"
                        aria-label="Previous featured photograph"
                        onClick={() => stepFeature(-1)}
                      >
                        <ArrowLeftIcon />
                      </button>
                      <button
                        type="button"
                        className="sal-circle-btn"
                        aria-label="Next featured photograph"
                        onClick={() => stepFeature(1)}
                      >
                        <ArrowRightIcon />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ---- Collection Filter Toolbar & Grid ---- */}
        <section aria-label="Photo collection" className="sal-collection">
          <div ref={toolbarRef} className="sal-toolbar">
            <nav className="sal-nav" aria-label="Filter photos">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={activeFilter === tab}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>

            <div className="sal-density" aria-label="Grid density">
              <button
                type="button"
                aria-label="Large grid"
                aria-pressed={!compact}
                onClick={() => setCompact(false)}
              >
                <GridLargeIcon />
              </button>
              <button
                type="button"
                aria-label="Compact grid"
                aria-pressed={compact}
                onClick={() => setCompact(true)}
              >
                <GridSmallIcon />
              </button>
            </div>
          </div>

          {selection.length === 0 ? (
            <div className="sal-empty">
              <p>Tap the heart on a photo to save it here.</p>
              <button
                type="button"
                className="sal-pill-btn"
                onClick={() => setActiveFilter("All photos")}
              >
                Browse all photos
              </button>
            </div>
          ) : (
            <div className={`sal-grid${compact ? " compact" : ""}`}>
              {selection.map((photo, idx) => {
                const saved = favourites.includes(photo.url);
                return (
                  <div
                    key={`${activeFilter}-${photo.url}`}
                    className="sal-tile"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    <button
                      type="button"
                      className="sal-open"
                      aria-label={`View ${photo.caption}`}
                      onClick={() => openViewer(selection, idx, false)}
                    >
                      <img src={photo.url} alt={photo.caption} draggable={false} loading="lazy" />
                    </button>
                    <button
                      type="button"
                      className="sal-like"
                      aria-pressed={saved}
                      aria-label={saved ? `Remove ${photo.caption} from favourites` : `Favourite ${photo.caption}`}
                      onClick={() => toggleFavourite(photo.url)}
                    >
                      <HeartIcon />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* ---- Quiet Light Editorial Production Dossier & Enquiry Strip ---- */}
      <section className="sal-dossier" aria-label="Production details and booking">
        <div className="sal-wrap">
          <div className="sal-dossier-grid">
            <div>
              <div className="sal-dossier-meta">
                <span className="sal-meta-pill">{house.refCode}</span>
                <span>{house.style}</span>
                <span>·</span>
                <span>Location fee: POA</span>
              </div>
              <h2>Production Notes &amp; Enquiry</h2>
              <p className="sal-dossier-summary">{house.summary}</p>

              <div className="sal-feature-tags">
                {house.features.map((feat) => (
                  <span key={feat} className="sal-feature-tag">
                    {feat}
                  </span>
                ))}
              </div>

              <div className="sal-dossier-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sal-pill-btn"
                >
                  <MessageIcon />
                  <span>
                    {favourites.length > 0
                      ? `WhatsApp Shortlist (${favourites.length})`
                      : "WhatsApp Availability"}
                  </span>
                </a>
                <a href={mailtoUrl} className="sal-pill-outline">
                  <MailIcon />
                  <span>Email Brief</span>
                </a>
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sal-pill-outline"
                >
                  <CalendarIcon />
                  <span>Book Recce</span>
                </a>
                <button type="button" onClick={handleCopyLink} className="sal-pill-outline">
                  {linkCopied ? <CheckIcon /> : <LinkIcon />}
                  <span>{linkCopied ? "Link copied" : "Copy link"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadAll}
                  disabled={Boolean(downloadState?.active)}
                  className="sal-pill-outline"
                  title={`Download all ${total} photos (ZIP)`}
                >
                  <DownloadIcon />
                  <span>
                    {downloadState?.active
                      ? `Preparing ZIP (${downloadState.done}/${downloadState.total})…`
                      : "Download all (ZIP)"}
                  </span>
                </button>
              </div>
            </div>

            <div className="sal-specs-box">
              <div className="sal-spec-row">
                <span className="sal-spec-label">Spaces</span>
                <span className="sal-spec-value">{house.specs.bedrooms}</span>
              </div>
              <div className="sal-spec-row">
                <span className="sal-spec-label">Parking</span>
                <span className="sal-spec-value">{house.specs.parking}</span>
              </div>
              <div className="sal-spec-row">
                <span className="sal-spec-label">Access</span>
                <span className="sal-spec-value">{house.specs.access}</span>
              </div>
              <div className="sal-spec-row">
                <span className="sal-spec-label">Lighting</span>
                <span className="sal-spec-value">{house.specs.lighting}</span>
              </div>
              <div className="sal-spec-row">
                <span className="sal-spec-label">Ideal Crew</span>
                <span className="sal-spec-value">{house.specs.crewSuitability}</span>
              </div>
              <div className="sal-spec-row">
                <span className="sal-spec-label">Protocol</span>
                <span className="sal-spec-value">{house.specs.specialNotes}</span>
              </div>
            </div>
          </div>

          <div className="sal-dossier-foot">
            <span>
              SA Locations · Jardin Roestorff ({" "}
              <a href="tel:+27734921998">+27 73 492 1998</a> ·{" "}
              <a href="mailto:jardin@salocations.com">jardin@salocations.com</a> )
            </span>
            <Link to="/scouted-images-database">← Browse all Film &amp; Photography Locations</Link>
          </div>
        </div>
      </section>

      {/* ---- Fullscreen Dark Lightbox Viewer (#0b1718) ---- */}
      {viewerList && activeViewerPhoto && (
        <div
          className="sal-pres-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        >
          <div className="sal-top">
            <div className="sal-caption-wrap">
              <div className="sal-caption-cat">
                {activeViewerPhoto.category} · {house.name}
              </div>
              <p className="sal-caption">{activeViewerPhoto.caption}</p>
            </div>
            <div className="sal-top-actions">
              <button
                type="button"
                className="sal-dlg-btn"
                aria-pressed={favourites.includes(activeViewerPhoto.url)}
                aria-label={
                  favourites.includes(activeViewerPhoto.url)
                    ? "Remove from favourites"
                    : "Save to favourites"
                }
                onClick={() => toggleFavourite(activeViewerPhoto.url)}
              >
                <HeartIcon />
              </button>
              <button
                type="button"
                className="sal-dlg-btn"
                aria-label="Close viewer"
                onClick={closeViewer}
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div
            className="sal-stage"
            onTouchStart={(e) => {
              viewerTouchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = viewerTouchStartX.current;
              const end = e.changedTouches[0]?.clientX ?? null;
              viewerTouchStartX.current = null;
              if (start !== null && end !== null && Math.abs(end - start) > 50) {
                stepViewer(end < start ? 1 : -1);
              }
            }}
          >
            <img
              key={activeViewerPhoto.url}
              src={activeViewerPhoto.url}
              alt={activeViewerPhoto.caption}
              draggable={false}
            />
          </div>

          <div className="sal-bottom">
            <button
              type="button"
              className="sal-dlg-btn"
              aria-label="Previous photo"
              onClick={() => stepViewer(-1)}
            >
              <ArrowLeftIcon />
            </button>
            <span className="sal-position" aria-live="polite">
              {viewerIndex + 1} / {viewerList.length}
            </span>
            <button
              type="button"
              className="sal-dlg-btn"
              aria-label="Next photo"
              onClick={() => stepViewer(1)}
            >
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className="sal-dlg-btn sal-play-pin"
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={isPlaying}
              onClick={() => setIsPlaying((p) => !p)}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
