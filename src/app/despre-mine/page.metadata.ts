import type { Metadata } from "next";

const titleText = "Meditații Matematică Pitești | Denisa Niță";
const description =
  "Află cine sunt și cum te pot ajuta să obții rezultate la matematică. Meditații pentru Bacalaureat și Evaluare Națională în Pitești și online.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "denisa nita",
    "profesor matematica pitesti",
    "despre dsmath center",
    "experienta meditatii matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/despre-mine",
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
    type: "profile",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/despre-mine",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
