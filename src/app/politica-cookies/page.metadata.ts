import type { Metadata } from "next";

const titleText = "Politica Cookie-urilor";
const description =
  "Informații despre utilizarea cookie-urilor și modul în care acestea contribuie la funcționarea și îmbunătățirea platformei.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "politica cookies",
    "cookie-uri site educatie",
    "setari cookies dsmath center",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/politica-cookies",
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
    canonical: "https://www.dsmathcenter.ro/politica-cookies",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
