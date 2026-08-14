import type { Metadata } from "next";

const titleText =
  "Recenzii Meditații Matematică | Bacalaureat și Evaluare Națională";
const description =
  "Citește părerile elevilor despre meditațiile la matematică pentru Bacalaureat și Evaluare Națională desfășurate online și în Pitești.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "recenzii meditatii matematica",
    "pareri elevi bac matematica",
    "testimoniale dsmath center",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/recenzii",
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
    canonical: "https://www.dsmathcenter.ro/recenzii",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
