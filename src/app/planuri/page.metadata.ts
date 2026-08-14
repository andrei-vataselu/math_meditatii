import type { Metadata } from "next";

const titleText = "Prețuri Meditații Matematică Pitești și Online";
const description =
  "Vezi prețurile pentru meditații la matematică în Pitești și online. Pregătire pentru Bacalaureat, Evaluare Națională și clasele V-XII.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "pret meditatii matematica",
    "pret meditatii matematica pitesti",
    "planuri meditatii pitesti",
    "planuri dsmath center",
    "abonament bac matematica",
    "resurse gratuite matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/planuri",
    siteName: "DSMath Center",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "DSMath Center Logo, Meditatii",
      },
    ],
    locale: "ro_RO",
    type: "website",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/planuri",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
