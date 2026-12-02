import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://techinvention.net";
  const services = [
    "custom-web-development",
    "wordpress-elementor-pro",
    "ai-agents-automation",
    "shopify-ecommerce",
    "ui-ux-figma-design",
    "technical-seo-speed",
  ];
  const blogs = [
    "why-custom-web-development-beats-templates-for-seo",
    "how-to-keep-wordpress-elementor-fast-and-secure",
    "automating-business-workflows-with-custom-ai-agents",
    "ecommerce-conversion-optimization-tips-for-shopify",
    "why-ui-ux-design-in-figma-saves-development-costs",
    "technical-seo-and-llms-txt-guide-for-ai-search",
  ];

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    ...services.map((slug) => ({
      url: `${baseUrl}/services/${slug}/`,
      lastModified: new Date(),
      priority: 0.9,
    })),
    ...blogs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}/`,
      lastModified: new Date(),
      priority: 0.8,
    })),
  ];
}
