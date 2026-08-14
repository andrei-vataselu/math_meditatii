import type { Metadata } from "next";

const titleText =
  "Resurse Gratuite Matematică | Bacalaureat și Evaluare Națională";
const description =
  "Descarcă gratuit materiale de matematică pentru Bacalaureat și Evaluare Națională. Formule, exerciții, teste și subiecte oficiale.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "resurse gratuite matematica",
    "subiecte bac pdf",
    "materiale matematica bacalaureat",
    "culegeri bac",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/resurse-gratuite",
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
    canonical: "https://www.dsmathcenter.ro/resurse-gratuite",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
