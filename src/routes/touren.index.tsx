import { createFileRoute } from "@tanstack/react-router";
import { TOURS_PATH } from "@/components/secret-islands/tour-slugs";

/** Former German overview /touren → /tours (permanent; any ?lang= is dropped). */
export const Route = createFileRoute("/touren/")({
  server: {
    handlers: {
      GET: () => new Response(null, { status: 301, headers: { location: TOURS_PATH, "cache-control": "public, max-age=3600" } }),
    },
  },
});
