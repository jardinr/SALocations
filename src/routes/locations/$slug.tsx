import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getHouseBySlug } from "@/data/houseLocations";
import { LocationPresentation } from "@/components/LocationPresentation";
import "@/styles/location-presentation.css";

function LocationNotFound() {
  return (
    <div className="sal-pres">
      <header className="sal-header">
        <div className="sal-wrap sal-header-inner">
          <div className="sal-header-left">
            <Link to="/" className="sal-brand">
              SALocations
            </Link>
          </div>
          <Link to="/scouted-images-database" className="sal-pill-btn">
            Browse Film &amp; Photography Locations
          </Link>
        </div>
      </header>
      <main className="sal-wrap" style={{ padding: "88px 0" }}>
        <div className="sal-empty">
          <p>We couldn't find that location presentation.</p>
          <Link to="/scouted-images-database" className="sal-pill-btn">
            Browse Film &amp; Photography Locations
          </Link>
        </div>
      </main>
    </div>
  );
}

export const Route = createFileRoute("/locations/$slug")({
  loader: ({ params }) => {
    const house = getHouseBySlug(params.slug);
    if (!house) {
      throw notFound();
    }
    return { house };
  },
  head: ({ loaderData }) => {
    const house = loaderData?.house;
    if (!house) {
      return {
        meta: [{ title: "Location Not Found | SALocations" }],
      };
    }
    const canonical = `https://www.salocations.com/locations/${house.id}`;
    const ogImage = `https://www.salocations.com${house.heroImage}`;
    const description = `Film & Photography Location in ${house.suburb}, Western Cape. ${house.name} — ${house.style}. ${house.summary}`;
    return {
      meta: [
        { title: `${house.name} | SALocations` },
        { name: "description", content: description },
        { property: "og:title", content: `${house.name} | SALocations` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "SALocations" },
        { property: "og:url", content: canonical },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${house.name} | SALocations` },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: canonical }],
    };
  },
  component: LocationRoutePage,
  notFoundComponent: LocationNotFound,
});

function LocationRoutePage() {
  const { house } = Route.useLoaderData();
  return <LocationPresentation house={house} />;
}
