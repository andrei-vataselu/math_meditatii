import type { Metadata } from "next";

const titleText = "Contact Meditații Matematică Pitești și Online";
const description =
  "Contactează-ne pentru meditații la matematică în Pitești sau online. Înscrieri pentru Bacalaureat, Evaluare Națională și informații despre cursuri.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "contact meditatii matematica",
    "meditatii pitesti",
    "meditatii matematica pitesti",
    "pregatire bac pitesti",
    "meditatii online matematica",
    "denisa nita contact",
    "whatsapp meditatii bac",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/contact",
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
    type: "website",
  },
  alternates: {
    canonical: "https://www.dsmathcenter.ro/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
