import type { Metadata } from "next";

const titleText = "Politica de Confidențialitate";
const description =
  "Află cum sunt colectate, utilizate și protejate datele personale atunci când folosești platforma de meditații la matematică.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "politica confidentialitate",
    "gdpr dsmath center",
    "date personale meditatii",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/privacy",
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
    canonical: "https://www.dsmathcenter.ro/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
