import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { GuideShell } from "@/components/krabi-guide/guide-ui";
import { TourLandingPage } from "@/components/krabi-guide/tour-page";
import { btn } from "@/components/secret-islands/fx";
import { getTourArticleCards } from "@/lib/server/guide-data";
import { getTourPage } from "@/components/secret-islands/tour-pages";
import { tourHead } from "@/components/secret-islands/tour-seo";

/** One tour landing page (English only). Former /touren/<slug> addresses 301 here (src/routes/touren.$slug.tsx). */
export const Route = createFileRoute("/tours/$slug")({
  // Unknown slug → 404 (not a crash). The tour copy is bundled; only the ≤4 matching guide cards come from the server.
  loader: async ({ params }) => {
    const found = getTourPage(params.slug);
    if (!found) throw notFound();
    const articles = await getTourArticleCards({ data: { tourId: found.tour.id } });
    return { slug: params.slug, articles };
  },
  head: ({ loaderData }) => tourHead(loaderData?.slug ?? ""),
  component: TourRoute,
  notFoundComponent: TourNotFound,
});

function TourRoute() {
  const { slug, articles } = Route.useLoaderData();
  return <TourLandingPage slug={slug} articles={articles} />;
}

function TourNotFound() {
  return (
    <GuideShell>
      <section className="mx-auto max-w-2xl px-4 pb-10 pt-32 text-center">
        <h1 className="text-3xl font-extrabold">Tour not found</h1>
        <p className="mt-3 text-slate-300">This tour doesn’t exist (any more). You’ll find all our private catamaran tours in the overview.</p>
        <Link to="/tours" className={`${btn.primary} mt-6`}>
          All tours
        </Link>
      </section>
    </GuideShell>
  );
}
