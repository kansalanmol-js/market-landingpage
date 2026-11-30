import { useLanguage } from "../context/LanguageContext";

const TICKER_ITEMS = [
  "FREE VIP TRADES",
  "ZOOM SESSIONS WITH ANISH SIR",
  "4M+ ON YOUTUBE",
  "350K+ ON TELEGRAM",
  "FOREX",
  "CRYPTO",
  "INDIAN MARKET",
  "100% FREE FOR MEMBERS",
];

export default function MarqueeTicker() {
  const { tr } = useLanguage();

  const renderTrack = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center">
      {TICKER_ITEMS.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center gap-3 px-4 text-[11px] font-bold tracking-[0.14em] text-(--muted) uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span>{tr(item)}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="w-full overflow-hidden py-1.5 bg-[#ff59b6]/5"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="animate-marquee">
        {renderTrack("a")}
        {renderTrack("b")}
      </div>
    </div>
  );
}
