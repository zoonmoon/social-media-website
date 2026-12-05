import { databaseConnection, executeQuery } from "@/app/api/utils";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.artyxpress.com"
).replace(/\/+$/, "");

export const STATIC_SITEMAP_PAGES = [
  { path: "/", label: "Home" },
  { path: "/blogs-v2", label: "Blogs" },
  { path: "/landing-pages", label: "Landing Pages" },
  { path: "/pages/about-us", label: "About Us" },
  { path: "/pages/be-the-one", label: "Be the One" },
  { path: "/pages/contact-us", label: "Contact Us" },
  { path: "/pages/faq", label: "FAQ" },
  { path: "/pages/privacy-policy", label: "Privacy Policy" },
  { path: "/pages/terms-of-use", label: "Terms of Use" },
  { path: "/artists-of-months", label: "Featured Artists" },
  { path: "/supporters", label: "Tippers List" },
  { path: "/collaboration-requests", label: "Collaboration Requests" },
  { path: "/sitemap", label: "Sitemap" },
];

export function getBlogPath(blog) {
  const blogRoute = blog.version == 1 ? "/blogs" : "/blogs-v2";
  return `${blogRoute}/${encodeURIComponent(blog.slug)}`;
}

export async function getSitemapData() {
  const connection = await databaseConnection();

  try {
    const blogs = await executeQuery(
      connection,
      `SELECT title, slug, version, updated_at, created_at
       FROM blogs
       WHERE status = 'published' AND slug IS NOT NULL AND slug <> ''
       ORDER BY title`
    );
    const pages = await executeQuery(
      connection,
      `SELECT title, slug, updated_at, created_at
       FROM dynamic_pages
       WHERE status = 'published' AND slug IS NOT NULL AND slug <> ''
       ORDER BY title`
    );

    return { blogs, pages };
  } finally {
    connection.end();
  }
}
