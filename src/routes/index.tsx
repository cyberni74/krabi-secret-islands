import { createFileRoute } from "@tanstack/react-router";
import { SEO_META } from "@/components/secret-islands/content";
import { validateLangSearch } from "@/components/secret-islands/lang-context";
import { SecretIslandsPage } from "@/components/secret-islands/page";
import { documentDescription, documentTitle } from "@/components/secret-islands/meta-fit";
import { BRAND_HEAD_LINKS, DEFAULT_OG_IMAGE, LANDING_PATH, ROBOTS_LARGE_IMAGES, landingJsonLd, langLinks, pageUrl, socialMeta } from "@/components/secret-islands/seo";
import { translate } from "@/components/secret-islands/store";
import { getPublicReviews } from "@/lib/server/guest-reviews";


export const Route = createFileRoute("/")({
  // English only; former `?lang=` URLs are 301-redirected by the server middleware.
  validateSearch: validateLangSearch,
  loader: () => getPublicReviews(),
  head: ({ match, loaderData }) => {
    const lang = "en" as const;
    const rawTitle = translate(SEO_META.title, lang);
    const rawDescription = translate(SEO_META.description, lang);
    const title = documentTitle(rawTitle);
    const description = documentDescription(rawDescription);
    const url = pageUrl(LANDING_PATH, lang);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "theme-color", content: "#0a192f" },
        ROBOTS_LARGE_IMAGES,
        ...socialMeta({ title, description, url, image: DEFAULT_OG_IMAGE.src, imageSize: DEFAULT_OG_IMAGE, imageAlt: DEFAULT_OG_IMAGE.alt.en, type: "website", lang }),
        { "script:ld+json": landingJsonLd(lang, loaderData) },
      ],
      links: [
        ...langLinks(LANDING_PATH),
        ...BRAND_HEAD_LINKS,
      ],
    };
  },
  component: SecretIslandsRoute,
});

function SecretIslandsRoute() {
  const { lang } = Route.useSearch();
  const reviews = Route.useLoaderData();
  return <SecretIslandsPage urlLang={lang} reviews={reviews} />;
}
