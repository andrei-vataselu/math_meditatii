import type { Metadata } from "next";

const titleText = "Termeni și Condiții";
const description =
  "Consultă termenii și condițiile privind utilizarea platformei, înscrierea la meditații, comenzile de culegeri și utilizarea materialelor.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "termeni si conditii",
    "conditii utilizare site",
    "drepturi obligatii cursuri online",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/termeni-si-conditii",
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
    canonical: "https://www.dsmathcenter.ro/termeni-si-conditii",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
