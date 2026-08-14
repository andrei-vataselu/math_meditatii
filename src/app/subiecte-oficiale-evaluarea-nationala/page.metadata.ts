import type { Metadata } from "next";

const titleText = "Subiecte Oficiale Evaluare Națională Matematică";
const description =
  "Subiecte oficiale și bareme pentru Evaluarea Națională la matematică. Pregătește-te eficient folosind toate sesiunile disponibile.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "subiecte evaluare nationala matematica",
    "barem evaluare nationala",
    "subiecte oficiale en",
    "pregatire evaluare nationala",
    "examen clasa a 8 a matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/subiecte-oficiale-evaluarea-nationala",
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
    canonical: "https://www.dsmathcenter.ro/subiecte-oficiale-evaluarea-nationala",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
