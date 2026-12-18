import { createFileRoute } from "@tanstack/react-router";
import { legacyTourLocation } from "@/components/secret-islands/tour-slugs";

/**
 * Former German tour pages /touren/<slug> → /tours/<english-slug> (permanent, one hop; any ?lang= is dropped).
 * Removed tours go to the closest current tour, fishing trips and unknown slugs to /tours (see LEGACY_TOUR_SLUGS).
 */
export const Route = createFileRoute("/touren/$slug")({
  server: {
    handlers: {
      GET: ({ params }) =>
        new Response(null, {
          status: 301,
          headers: { location: legacyTourLocation(params.slug), "cache-control": "public, max-age=3600" },
        }),
    },
  },
});
