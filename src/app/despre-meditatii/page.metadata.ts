import type { Metadata } from "next";

const titleText =
  "Meditații Matematică pentru Bacalaureat și Evaluare Națională";
const description =
  "Descoperă modul de desfășurare al meditațiilor la matematică, atât online cât și în Pitești. Lecții structurate pentru Bacalaureat și Evaluare Națională.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "despre meditatii matematica",
    "meditatii pitesti",
    "curs matematica pitesti",
    "curs bac matematica",
    "pregatire evaluare nationala",
    "sedinte online matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/despre-meditatii",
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
    canonical: "https://www.dsmathcenter.ro/despre-meditatii",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
