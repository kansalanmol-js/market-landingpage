import { useLanguage } from "../../context/LanguageContext";
import { useState } from "react";

export default function LiveTradesCard() {
  const { tr } = useLanguage();
  const [hovered, setHovered] = useState(false);

  return (
    <section className="surface-card p-5">
      <p className="mb-1 flex items-center gap-2 text-[11px] font-extrabold tracking-[0.18em] text-(--pink) uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-(--pink)" />
        LIVE IN THE APP
      </p>
      <h2 className="font-display mb-3 text-base font-bold text-(--ink)">
        {tr("VIP trades, posted live")}
      </h2>

      {/* box */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative aspect-video overflow-hidden rounded-xl border border-(--line) bg-black"
      >
        <img
          src="/mg-feed.webp"
          alt="VIP trades feed"
          style={{
            transform: hovered ? "translateY(-65%)" : "translateY(-6%)",
          }}
          className="h-auto w-full object-cover transition-transform duration-3500 ease-in-out"
        />

        {!hovered &&
          <div
            className={`pointer-events-none absolute top-3 right-3 flex items-center justify-center bg-black/40 transition-opacity duration-200 `}
          >
            <span
              className="rounded-full border border-gray-600 bg-gray-900 px-4 py-1.5 text-xs font-bold text-(--ink)"
            >
              {tr("Hover for more trades")}
            </span>
          </div>
        }
      </div>

      <p className="mt-2.5 text-xs text-(--dim)">
        {tr("Real posts from the Market Genius app.")}
      </p>
    </section>
  );
}
