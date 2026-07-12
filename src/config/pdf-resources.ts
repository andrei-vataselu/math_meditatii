/** Filesystem + public URL roots for exam PDFs under public/Subiecte/. */

export const bacCategories = [
  "Matematica Informatica",
  "Stiinte ale naturii",
  "Tehnologic",
  "Pedagogic",
] as const;

export const pdfResourceRoots = {
  bacSubiecteOficiale: {
    fsPath: "public/Subiecte/Bacalaureat/Subiecte oficiale",
    urlPath: "/Subiecte/Bacalaureat/Subiecte oficiale",
  },
  bacSimulariJudetene: {
    fsPath: "public/Subiecte/Bacalaureat/Simulari Judetene",
    urlPath: "/Subiecte/Bacalaureat/Simulari Judetene",
  },
  enSubiecteOficiale: {
    fsPath: "public/Subiecte/Evaluarea nationala/Subiecte Oficiale",
    urlPath: "/Subiecte/Evaluarea nationala/Subiecte Oficiale",
  },
  enSimulariJudetene: {
    fsPath: "public/Subiecte/Evaluarea nationala/Simulari Judetene",
    urlPath: "/Subiecte/Evaluarea nationala/Simulari Judetene",
  },
} as const;
