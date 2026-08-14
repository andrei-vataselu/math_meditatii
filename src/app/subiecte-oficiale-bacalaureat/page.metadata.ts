import type { Metadata } from "next";

const titleText =
  "Subiecte Oficiale Bacalaureat Matematică | Toate Sesiunile";
const description =
  "Subiecte oficiale la matematică pentru Bacalaureat, bareme și arhivă completă. Exersează folosind modelele Ministerului Educației.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "subiecte bac matematica",
    "barem bac matematica",
    "subiecte oficiale bacalaureat",
    "mate info tehnologic pedagogic",
    "pregatire bac matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/subiecte-oficiale-bacalaureat",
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
    type: "article",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/subiecte-oficiale-bacalaureat",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
