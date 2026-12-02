import {
  getBlogPath,
  getSitemapData,
  SITE_URL,
  STATIC_SITEMAP_PAGES,
} from "./sitemap-data";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const { blogs, pages } = await getSitemapData();

  const staticEntries = STATIC_SITEMAP_PAGES.map((page) => ({
    url: new URL(page.path, SITE_URL).href,
  }));
  const blogEntries = blogs.map((blog) => ({
    url: new URL(getBlogPath(blog), SITE_URL).href,
    lastModified: blog.updated_at || blog.created_at || undefined,
  }));
  const dynamicPageEntries = pages.map((page) => ({
    url: new URL(
      `/landing-pages/${encodeURIComponent(page.slug)}`,
      SITE_URL
    ).href,
    lastModified: page.updated_at || page.created_at || undefined,
  }));

  return [...staticEntries, ...blogEntries, ...dynamicPageEntries];
}
