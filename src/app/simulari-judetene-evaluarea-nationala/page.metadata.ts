import type { Metadata } from "next";

const titleText = "Simulări Județene Evaluare Națională Matematică";
const description =
  "Simulări județene pentru Evaluarea Națională la matematică. Exersează pe subiecte reale și verifică rezolvările complete.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "simulari judetene evaluare nationala",
    "simulare en matematica",
    "subiecte simulare evaluare nationala",
    "barem simulare en matematica",
    "pregatire evaluare nationala",
    "examen clasa a 8 a matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/simulari-judetene-evaluarea-nationala",
    siteName: "DS Math Center",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "DS Math Center Logo",
      },
    ],
    locale: "ro_RO",
    type: "article",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/simulari-judetene-evaluarea-nationala",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
