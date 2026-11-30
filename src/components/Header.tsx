import { useLanguage } from "../context/LanguageContext";
import { useDevice } from "../context/DeviceContext";

interface HeaderProps {
  onOpenStatus?: () => void;
}

export default function Header({ onOpenStatus }: HeaderProps) {
  const { lang, toggleLang } = useLanguage();
  const { isPortrait } = useDevice();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg 0">
            <img src="/public/headerIcon.webp" alt="Market Genius" />
          </div>
          <div className="text-base font-bold tracking-tight text-white">
            <p className="text-[9px] font-Manrope uppercase text-pink-500">Welcome to THE</p>
            <p>Market Genius Community</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/60 hover:text-amber-300"
          >
            {lang === "en" ? "हिन्दी" : "English"}
          </button>

          {!isPortrait && onOpenStatus && (
            <button
              type="button"
              onClick={onOpenStatus}
              className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              {lang === "en" ? "Check VIP Status" : "VIP स्टेटस देखें"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}