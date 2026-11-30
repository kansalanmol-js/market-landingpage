import { useLanguage } from "../context/LanguageContext";

export default function Header() {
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
          <p className="font-display text-base font-bold tracking-tight text-(--ink) sm:text-base">
            {tr("Market Genius Community")}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleLang}
        className="cursor-pointer rounded-full border border-(--line) bg-(--card) px-4 py-1.5 text-xs font-semibold text-(--ink) transition hover:border-(--pink)/60 hover:bg-(--card2)"
      >
        {lang === "en" ? "हिन्दी" : "English"}
      </button>
    </header>
  );
}
