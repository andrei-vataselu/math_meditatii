"use client";

import { useState } from "react";

type LazyMapEmbedProps = {
  embedUrl: string;
  mapsUrl: string;
  title: string;
};

export default function LazyMapEmbed({
  embedUrl,
  mapsUrl,
  title,
}: LazyMapEmbedProps) {
  const [showMap, setShowMap] = useState(false);

  return (
    <>
      <div className="rounded-2xl overflow-hidden border border-white/20 min-h-[280px] sm:min-h-[360px] md:min-h-[420px] bg-black/30">
        {showMap ? (
          <iframe
            title={title}
            src={embedUrl}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full min-h-[280px] sm:min-h-[360px] md:min-h-[420px]"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowMap(true)}
            className="w-full min-h-[280px] sm:min-h-[360px] md:min-h-[420px] flex flex-col items-center justify-center gap-3 px-6 text-center text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="text-lg font-semibold">Încarcă harta Google Maps</span>
            <span className="text-sm text-gray-300 max-w-sm">
              Harta se încarcă doar când apeși aici, ca pagina să rămână rapidă.
            </span>
          </button>
        )}
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-[#FEBFD2] hover:text-[#FAD4E4] text-sm font-medium transition-colors"
      >
        Deschide în Google Maps
      </a>
    </>
  );
}
