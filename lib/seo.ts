import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://agpmusic.org"
).replace(/\/+$/, "");

export const SITE_NAME = "AGP Music — Assemblage of Gospel Propellers";

export const SITE_KEYWORDS: string[] = [
  "AGP",
  "AGP Music",
  "A.G.P Music",
  "Assemblage of Gospel Propellers",
  "AGP Propellers",
  "BCS",
  "BCS Music",
  "BCS Gospel Music",
  "BCS Choir",
  "Brotherhood",
  "Brotherhood of the Cross and Star",
  "Brotherhood of the Cross and Star Music",
  "Brotherhood Gospel Music",
  "White Garment",
  "White Garment Music",
  "White Garment Gospel",
  "White Garment Gospel Music",
  "White Garment Choir",
  "Gospel",
  "Gospel Music",
  "Gospel Propagation",
  "Propagate the Gospel",
  "Propel the Gospel",
  "Christian Gospel Music",
  "Worship Music",
  "Praise and Worship",
  "African Gospel Music",
  "Prophecy Fulfilled",
  "Prophecy Fulfilled Album",
  "Alpha and Omega",
  "Ami Mkpodu Mmo",
  "Here Comes the Ruler",
  "I Am Working on It",
  "I Will Never Get Tired",
  "Seek Ye First",
  "The Father Has Come",
  "The Only Oga",
];

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  extraKeywords?: string[];
};

export function buildPageMetadata({
  title,
  description,
  path,
  extraKeywords = [],
}: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;

  return {
    title,
    description,
    keywords: [...SITE_KEYWORDS, ...extraKeywords],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/images/banner_new.png",
          width: 1200,
          height: 1200,
          alt: "AGP Music — Prophecy Fulfilled Debut Album",
        },
        {
          url: "/images/AGPLogo.jpeg",
          width: 1024,
          height: 1024,
          alt: "AGP Music Official Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/banner_new.png"],
    },
  };
}
