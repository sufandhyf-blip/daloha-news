import type { MetadataRoute } from "next";

const SITE_URL = "https://daloha-news.vercel.app";

const CATEGORIES = [
  "pendidikan",
  "lingkungan",
  "wisata",
  "perikanan",
  "pemerintahan",
  "budaya",
  "ekonomi",
  "hukum",
  "opini",
  "daerah",
  "nasional",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1,
    },
    ...CATEGORIES.map((slug) => ({
      url: `${SITE_URL}/kanal/${slug}`,
      lastModified: now,
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
  ];
}