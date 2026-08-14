import type { Metadata } from "next";

const titleText =
  "Simulări Județene Bacalaureat Matematică | Subiecte PDF";
const description =
  "Colecție completă de simulări județene la matematică pentru Bacalaureat. Descarcă gratuit subiecte și bareme în format PDF.";

const metadata: Metadata = {
  title: { absolute: titleText },
  description,
  keywords: [
    "simulari judetene bac",
    "simulare bac matematica",
    "subiecte simulare bacalaureat",
    "barem simulare bac matematica",
    "mate info tehnologic pedagogic",
    "pregatire bac matematica",
  ],
  openGraph: {
    title: titleText,
    description,
    url: "https://www.dsmathcenter.ro/simulari-judetene-bacalaureat",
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
    canonical: "https://www.dsmathcenter.ro/simulari-judetene-bacalaureat",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default metadata;
