import { createFileRoute } from "@tanstack/react-router";

/** Old URLs from the time the site lived under /secret-islands: one hop to the current (English) path. */
export const Route = createFileRoute("/secret-islands/$")({
  server: {
    handlers: {
      GET: ({ request, params }) => {
        const url = new URL(request.url);
        const rest = params._splat ?? "";
        const path = rest.startsWith("anfragen") ? "/anfragen" : "/";
        const paramsOut = new URLSearchParams(url.search);
        paramsOut.delete("lang");
        const qs = paramsOut.toString();
        return new Response(null, {
          status: 301,
          headers: { location: qs ? `${path}?${qs}` : path, "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
