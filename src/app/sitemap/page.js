import Link from "next/link";
import {
  getBlogPath,
  getSitemapData,
  STATIC_SITEMAP_PAGES,
} from "../sitemap-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sitemap | ArtXpress",
  description: "Browse the public pages, blogs, and landing pages on ArtXpress.",
};

function LinkList({ entries }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.path}>
          <Link href={entry.path}>{entry.title || entry.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SitemapPage() {
  const { blogs, pages } = await getSitemapData();

  const blogLinks = blogs.map((blog) => ({
    path: getBlogPath(blog),
    title: blog.title,
  }));
  const dynamicPageLinks = pages.map((page) => ({
    path: `/landing-pages/${encodeURIComponent(page.slug)}`,
    title: page.title,
  }));

  return (
    <main style={{ maxWidth: 960, background:'white', margin: "32px auto", padding: "10px 20px 100px" }}>
      <h1>Sitemap</h1>

      <section aria-labelledby="main-pages">
        <h2 id="main-pages">Pages</h2>
        <LinkList
          entries={STATIC_SITEMAP_PAGES.map((page) => ({
            path: page.path,
            label: page.label,
          }))}
        />
      </section>

      <section aria-labelledby="blogs">
        <h2 id="blogs">Blogs</h2>
        <LinkList entries={blogLinks} />
      </section>

      <section aria-labelledby="landing-pages">
        <h2 id="landing-pages">Landing Pages</h2>
        <LinkList entries={dynamicPageLinks} />
      </section>
    </main>
  );
}
