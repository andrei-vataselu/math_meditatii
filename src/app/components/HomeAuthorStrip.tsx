import Image from "next/image";
import Link from "next/link";

/**
 * Compact author / E-E-A-T strip for homepage local trust.
 */
export default function HomeAuthorStrip() {
  return (
    <section
      className="relative py-10 md:py-14 px-6"
      aria-labelledby="home-author-heading"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 text-center sm:text-left">
          <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-full overflow-hidden border-2 border-[#FEBFD2]/80 shadow-[0_0_24px_rgba(254,191,210,0.15)]">
            <Image
              src="/denisa/denisa.jpg"
              alt="Denisa Niță — meditații matematică Pitești"
              width={112}
              height={112}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm uppercase tracking-wide text-[#FEBFD2]/90 mb-1">
              Cine predă
            </p>
            <h2
              id="home-author-heading"
              className="text-2xl sm:text-3xl font-bold text-white mb-2"
            >
              Denisa Niță
            </h2>
            <p className="text-sm text-gray-400 mb-2">
              Niță Denisa Ștefania
            </p>
            <p className="text-gray-200 leading-relaxed mb-3">
              Studentă Math-Info la Politehnica București, cu peste 50 de elevi
              pregătiți — meditații matematică Pitești și online, pentru Bac și
              Evaluare Națională.
            </p>
            <Link
              href="/despre-mine"
              className="inline-flex items-center gap-1 text-[#FEBFD2] font-medium underline underline-offset-2 hover:text-white transition-colors"
            >
              Mai multe despre mine
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
