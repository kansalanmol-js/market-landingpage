import { useLanguage } from "../context/LanguageContext";

export const MARKETS = [
  "FOREX",
  "CRYPTO",
  "INDIAN MARKET",
  "PROP FIRM",
] as const;

export type MarketType = (typeof MARKETS)[number];

interface MarketTabsProps {
  active: MarketType;
  onChange: (market: MarketType) => void;
}

export default function MarketTabs({ active, onChange }: MarketTabsProps) {
  const { tr } = useLanguage();

  return (
    <div>
      <p className="mb-2.5 flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-(--pink) uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-(--pink)" />
        {tr("CHOOSE YOUR MARKET")}
      </p>

      <div className="grid w-full grid-cols-4 items-center gap-1 rounded-full border border-(--pink)/50 bg-white/[0.03] p-1.5 backdrop-blur-md md:inline-flex md:w-auto md:gap-1.5">
        {MARKETS.map((market) => {
          const isActive = active === market;
          return (
            <button
              key={market}
              type="button"
              onClick={() => onChange(market)}
              className={`flex h-full cursor-pointer items-center justify-center rounded-full px-2 py-2 text-center text-[11px] leading-tight font-bold tracking-wide transition md:px-4 md:py-1.5 md:text-xs md:whitespace-nowrap ${
                isActive
                  ? "bg-gradient-to-r from-[#ff4c9b] to-[#9b55ec] text-white shadow-sm"
                  : "text-(--muted) hover:text-(--ink)"
              }`}
            >
              {market}
            </button>
          );
        })}
      </div>
    </div>
  );
}
