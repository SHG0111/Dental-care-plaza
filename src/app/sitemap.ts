import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://plaza-dental-care.vercel.app";

  const staticPages = [
    "", "/about", "/dentists", "/services", "/gallery",
    "/testimonials", "/blog", "/contact", "/appointment",
    "/pricing", "/faq", "/careers",
    "/privacy-policy", "/terms-of-service", "/cookie-policy",
  ];

  const mainPages = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "weekly" as const : "monthly" as const,
    priority: page === "" ? 1.0 : 0.8,
  }));

  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...mainPages, ...servicePages, ...blogPages];
}
