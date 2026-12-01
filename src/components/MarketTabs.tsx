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

      <div className="grid w-full grid-cols-4 items-center  rounded-full border border-(--pink)/50 bg-(--card)  md:p-1 p-1 backdrop-blur-md md:inline-flex md:w-auto md:gap-1.5 shadow-[0_0_18px_rgba(237,92,169,0.34),inset_0_1px_0_rgba(255,255,255,0.38)]">
        {MARKETS.map((market) => {
          const isActive = active === market;
          return (
            <button
              key={market}
              type="button"
              onClick={() => onChange(market)}
              className={`relative flex h-full cursor-pointer items-center justify-center overflow-hidden rounded-full px-3 py-0.5 text-center text-[11px] leading-tight font-bold tracking-wide md:px-4 md:py-2 md:text-xs md:whitespace-nowrap ${isActive
                  ? "border border-[#ffa3d7]/50 bg-linear-to-r from-[#ed5ca9] via-[#bf6ef0] to-[#8c62f5] text-white shadow-[0_0_18px_rgba(237,92,169,0.34),inset_0_1px_0_rgba(255,255,255,0.38)]"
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
