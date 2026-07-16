import Link from "next/link";

const teasers = [
  {
    name: "S.",
    level: "Bac · clasa a XII-a",
    quote:
      "S. evoluează din ce în ce mai bine, dovadă nota de la test care e și meritul dumneavoastră.",
    result: "Progres confirmat de părinte: notă mai bună la test",
  },
  {
    name: "P.",
    level: "Bac · clasa a XI-a",
    quote:
      "Ai avut mereu răbdare cu mine… știu că am crescut mult, comparativ cu prima ședință de meditație.",
    result: "Progres clar față de prima ședință, pe drumul spre Bac",
  },
] as const;

export default function HomeTestimonials() {
  return (
    <section
      className="relative py-16 md:py-20 px-6"
      aria-labelledby="home-testimonials-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2
            id="home-testimonials-heading"
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Ce spun elevii
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Feedback real despre claritate, ritm și progres — majoritatea elevilor
            pregătiți pentru Bac au obținut note între 7 și 10.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {teasers.map((t) => (
            <blockquote
              key={t.name + t.level}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/20 text-left flex flex-col"
            >
              <p className="text-gray-200 italic leading-relaxed flex-1">
                „{t.quote}”
              </p>
              <footer className="mt-5 pt-4 border-t border-white/10">
                <cite className="not-italic text-[#FEBFD2] font-semibold">
                  {t.name}
                </cite>
                <p className="text-sm text-gray-400 mt-0.5">{t.level}</p>
                <p className="text-sm text-gray-200 mt-2">{t.result}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/recenzii"
            className="bg-gradient-to-r from-[#FEBFD2] to-[#FAD4E4] text-gray-800 px-8 py-3 rounded-full font-semibold hover:from-[#fef6f8] hover:to-[#fce9f0] transition-all duration-300 shadow-lg"
          >
            Vezi toate recenziile
          </Link>
        </div>
      </div>
    </section>
  );
}
