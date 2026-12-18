import { createFileRoute } from "@tanstack/react-router";
import { ToursHubPage } from "@/components/krabi-guide/tour-page";
import { toursHubHead } from "@/components/secret-islands/tour-seo";

/** Overview of all private catamaran tours (English only; the former /touren redirects here). */
export const Route = createFileRoute("/tours/")({
  head: () => toursHubHead(),
  component: ToursHubPage,
});
