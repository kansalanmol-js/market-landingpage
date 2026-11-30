import { useLanguage } from "../../context/LanguageContext";

export default function LiveTradesCard() {
  const { tr } = useLanguage();

  return (
    <section className="surface-card p-5">
      <p className="mb-1 flex items-center gap-2 text-[11px] font-extrabold tracking-[0.18em] text-(--pink) uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-(--pink)" />
        LIVE IN THE APP
      </p>
      <h2 className="font-display mb-3 text-base font-bold text-(--ink)">
        {tr("VIP trades, posted live")}
      </h2>

      {/* Video placeholder box */}
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-(--line) bg-black">
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-200 group-hover:opacity-100">
          <span className="rounded-full border border-(--pink)/60 bg-[#1c1140] px-4 py-1.5 text-xs font-bold text-(--ink)">
            {tr("Hover for more trades")}
          </span>
        </div>
      </div>

      <p className="mt-2.5 text-xs text-(--dim)">
        {tr("Real posts from the Market Genius app.")}
      </p>
    </section>
  );
}
