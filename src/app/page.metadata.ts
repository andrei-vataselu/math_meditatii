import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const titleText =
  "Meditații Matematică Pitești și Online | Bacalaureat & Evaluare Națională";
const description =
  "Pregătire la matematică pentru Bacalaureat și Evaluare Națională. Meditații în Pitești și online, lecții complete, culegeri, subiecte oficiale și resurse gratuite.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "meditații matematică",
    "meditații matematică Pitești",
    "pregătire bac matematică",
    "Denisa Niță",
    "DS Math Center",
    "evaluare națională matematică",
    "bacalaureat matematică",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/",
    siteName: "DS Math Center",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DS Math Center Logo",
      },
    ],
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: titleText,
    description,
    site: "@dsmathcenter",
    images: [`${siteConfig.url}/logo.png`],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
