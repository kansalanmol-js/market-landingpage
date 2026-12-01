import { useLanguage } from "../context/LanguageContext";
import type { MarketType } from "./MarketTabs";

export default function Header({ market }: { market: MarketType }) {
  const { lang, toggleLang, tr } = useLanguage();

  return (
    <header className="flex w-full items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center ">
          <img
            src="/headerIcon.webp"
            alt="Market Genius"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <div>
          <p className="text-[10px] font-extrabold tracking-[0.22em] text-(--pink) uppercase">
            {tr("Welcome to the")}
          </p>
          <p className="font-display text-base font-bold tracking-tight text-(--ink) md:text-xl">
            {market === "FOREX" && "Market Genius Community"}
            {market === "CRYPTO" && "Crypto Market Community"}
            {market === "INDIAN MARKET" && "Indian Market Community"}
            {market === "PROP FIRM" && "Prop Firm Community"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleLang}
        className="cursor-pointer rounded-full border border-(--line) bg-(--night) px-3 pt-1.25 pb-1 text-xs font-semibold text-(--ink) transition hover:border-(--pink)/60 hover:bg-(--card2)"
      >
        {lang === "en" ? "हिन्दी" : "English"}
      </button>
    </header>
  );
}
