import { existsSync, readdirSync } from "fs";
import { join } from "path";
import { pdfResourceRoots } from "@/config/pdf-resources";
import Design from "../components/Design";
import Header from "../components/Header";
import SearchableContent from "./SearchableContent";

interface YearPDF {
  name: string;
  path: string;
}

interface YearData {
  [year: number]: YearPDF[];
}

function getSimulariPDFsFromFolder(): YearData {
  const { fsPath, urlPath } = pdfResourceRoots.enSimulariJudetene;
  const basePath = join(process.cwd(), fsPath);
  const yearData: YearData = {};

  if (!existsSync(basePath)) return yearData;

  try {
    const years = readdirSync(basePath);

    for (const year of years) {
      const yearNum = parseInt(year);
      if (isNaN(yearNum)) continue;

      const yearPath = join(basePath, year);
      const files = readdirSync(yearPath);
      const pdfs: YearPDF[] = files
        .filter((file) => file.endsWith(".pdf"))
        .map((file) => ({
          name: file,
          path: `${urlPath}/${year}/${file}`,
        }));

      if (pdfs.length > 0) {
        yearData[yearNum] = pdfs;
      }
    }
  } catch (error) {
    console.error("Error reading PDFs:", error);
  }

  return yearData;
}

export default function SimulariJudeteneEvaluareaNationala() {
  const yearData = getSimulariPDFsFromFolder();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#5f0032] to-slate-900 overflow-hidden isolate">
      <Design />
      <Header />
      <SearchableContent yearData={yearData} />
    </div>
  );
}
