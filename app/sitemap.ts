import type { MetadataRoute } from "next";
import { PAGES, abs } from "@/lib/facts";
import { GUIDES } from "@/lib/guides";

/**
 * Only canonical, indexable, public pages, generated from the page registry and the guides.
 * lastModified is each page's own content date (see PAGES), never the build date; changefreq and
 * priority are left out because Google ignores them. Review routes, invite and routine links
 * (/r, /i) and anything unreleased are not in the registry, so they can't appear here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((page) => ({ url: abs(page.path), lastModified: page.updated })),
    ...GUIDES.map((guide) => ({ url: abs(`/guides/${guide.slug}`), lastModified: guide.updated })),
  ];
}
