import type { Metadata } from "next";

const titleText =
  "Hartă Site | Meditații Matematică, Bacalaureat și Evaluare Națională";
const description =
  "Explorează structura completă a site-ului cu pagini dedicate meditațiilor la matematică, Bacalaureatului, Evaluării Naționale și resurselor gratuite.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "site map",
    "sitemap dsmath center",
    "harta site meditatii matematica",
    "pagini dsmath center",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/sitemap",
    siteName: "DSMath Center",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "DSMath Center Logo",
      },
    ],
    locale: "ro_RO",
    type: "website",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/sitemap",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
