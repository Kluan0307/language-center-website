import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(indexable
        ? { allow: "/", disallow: ["/api/", "/tu-van", "/chinh-sach-bao-mat"] }
        : { disallow: "/" }),
    },
    sitemap: new URL("/sitemap.xml", siteUrl()).toString(),
  };
}
