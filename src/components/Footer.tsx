import { FaApple, FaBitcoin, FaBolt, FaGooglePlay, FaInstagram } from "react-icons/fa";
import { BsQrCode } from "react-icons/bs";
import { IoIosArrowForward } from "react-icons/io";
import {
  MdCampaign,
  MdOndemandVideo,
  MdOutlineChat,
  MdOutlineMarkChatUnread,
  MdTrendingUp,
} from "react-icons/md";
import { useLanguage } from "../context/LanguageContext";

const INSTAGRAM_CARDS = [
  {
    name: "Anish Singh Thakur",
    handle: "@anishsinghthakur",
    cta: "Connect with me on Instagram",
    href: "https://www.instagram.com/anishsinghthakur/",
  },
  {
    name: "Booming Bulls",
    handle: "@boomingbulls",
    cta: "Follow Booming Bulls on Instagram",
    href: "https://www.instagram.com/boomingbulls/",
  },
];

const COMMUNITY_LINKS = [
  {
    icon: MdCampaign,
    name: "Forex Telegram",
    description: "350K+ members, free market guidance & learning",
    href: "https://t.me/boomingbullscompany",
  },
  {
    icon: FaBitcoin,
    name: "Crypto Telegram",
    description: "Free market guidance & learning",
    href: "https://t.me/boomingbullscompany",
  },
  {
    icon: MdTrendingUp,
    name: "Indian Market Telegram",
    description: "Free Indian market guidance & learning",
    href: "https://t.me/boomingbullscompany",
  },
  {
    icon: MdOndemandVideo,
    name: "YouTube",
    description: "4M+ subscribers, live sessions",
    href: "https://www.youtube.com/@BoomingBulls",
  },
  {
    icon: FaBolt,
    name: "Super Trades Instagram",
    description: "Free market guidance & learning",
    href: "https://www.instagram.com/boomingbulls/",
  },
  {
    icon: MdOutlineMarkChatUnread,
    name: "WhatsApp Channel",
    description: "Free market guidance & learning",
    href: "https://wa.me/918109808849",
  },
  {
    icon: MdOutlineChat,
    name: "WhatsApp Support",
    description: "Help from our team",
    href: "https://wa.me/918109808849",
  },
];

const STORE_LINKS = [
  {
    icon: FaApple,
    eyebrow: "Download on the",
    label: "App Store",
    href: "https://apps.apple.com",
  },
  {
    icon: FaGooglePlay,
    eyebrow: "Get it on",
    label: "Google Play",
    href: "https://play.google.com",
  },
];

const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: ["Features", "About Us", "Reviews", "FAQ"],
  },
  {
    heading: "Legal",
    links: ["Terms and Conditions", "Privacy Policy", "Copyright"],
  },
];

export default function Footer() {
  const { tr } = useLanguage();

  return (
    <footer className="mt-10 pt-8 pb-12 border-t border-(--line)">
      {/* Community Header */}
      <h2 className="font-display mb-5 text-base font-bold text-(--ink) md:text-md">
        {tr("Stay close to the community")}
      </h2>

      {/* 2-Column Featured Instagram Cards */}
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {INSTAGRAM_CARDS.map((card) => (
          <a
            key={card.handle}
            href={card.href}
            target="_blank"
            rel="noreferrer"
            className="surface-card  flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-(--pink)/70 bg-(--pink)/5 hover:ring-1 hover:ring-(--pink)/90"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              {/* Instagram gradient ring + rotating icon on hover */}
              <div className="rounded-full bg-linear-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] p-0.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#160b33] text-white">
                  <FaInstagram className="text-xl" />
                </div>
              </div>

              <div className="min-w-0">
                <p className="truncate text-base font-bold text-(--ink)">{card.name}</p>
                <p className="truncate text-xs text-(--muted)">{card.handle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-xl bg-linear-to-r from-[#962FBF] via-[#D62976] to-[#f97316] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition group-hover:brightness-110">
                {tr(card.cta)}
              </span>

              <div className="hidden shrink-0 rounded-lg bg-white p-1.5 text-[#120a2a] sm:block">
                <BsQrCode className="text-5xl" />
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* 3-Column Social & Support Grid */}
      <div className="mb-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="surface-card group flex items-center gap-3.5 px-4 py-3 transition duration-200 hover:border-(--pink)/70 hover:bg-(--pink)/10 hover:ring-1 hover:ring-(--pink)/90 hover:-translate-y-0.5  "
            >
              <div className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#ff59b6] to-[#9b55ec] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
                <Icon className="text-xl" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-base font-bold text-(--ink)">{item.name}</p>
                <p className="truncate text-xs text-(--muted)">{tr(item.description)}</p>
              </div>

              <IoIosArrowForward className="shrink-0 text-lg text-(--dim) transition group-hover:translate-x-0.5 group-hover:text-(--pink)" />
            </a>
          );
        })}
      </div>

      {/* Bottom 3-Column Footer */}
      <div className="grid grid-cols-2 gap-8 border-t border-(--line) pt-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-3 flex items-center gap-2.5">
            <img src="/headerIcon.webp" alt="Market Genius" className="h-10 w-10 rounded-full object-contain" />
            <span className="font-display text-base font-bold tracking-wide text-(--ink) uppercase">
              Market Genius
            </span>
          </div>
          <p className="mb-4 max-w-sm text-sm leading-relaxed text-(--muted)">
            The educational app for traders. Market analysis, live trade insights, calculators and a
            community.
          </p>
          <div className="flex flex-wrap gap-3">
            {STORE_LINKS.map((store) => {
              const Icon = store.icon;
              return (
                <a
                  key={store.label}
                  href={store.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-(--line) bg-[#160b33] px-4 py-2.5 text-left transition duration-200 hover:border-(--pink)/70 hover:bg-(--pink)/10 hover:ring-1 hover:ring-(--pink)/90"
                >
                  <Icon className="text-lg text-(--ink)" />
                  <span className="leading-tight">
                    <span className="block text-[10px] text-(--muted)">{store.eyebrow}</span>
                    <span className="block text-sm font-bold text-(--ink)">{store.label}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading}>
            <p className="mb-3 text-xs font-extrabold tracking-[0.18em] text-(--pink) uppercase">
              {col.heading}
            </p>
            <ul className="space-y-2.5 text-sm text-(--muted)">
              {col.links.map((label) => (
                <li key={label}>
                  <a
                    href="https://marketgenius.co.in"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-(--ink) hover:underline hover:decoration-(--pink) hover:underline-offset-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Sub-footer & Disclaimer */}
      <div className="mt-8 border-t border-(--line) pt-6 text-sm leading-relaxed text-(--dim)">
        <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="font-semibold text-(--muted) flex items-center gap-1">
            <span>Presented by</span>
            <div className="flex items-center gap-2">
              <img src="/headerIcon.webp" alt="Market Genius" className="h-10 w-10 rounded-full object-contain" />
              <span className="font-bold text-(--ink) transition hover:text-(--ink) hover:underline hover:decoration-(--pink) hover:underline-offset-4">Booming Bulls Academy</span>
            </div>
          </div>


          <span>
            Copyright &copy; 2026 Booming Bulls For Education and Learning Services co. All rights reserved.
          </span>
        </div>
        <p>
          <strong className="text-(--muted)">Disclaimer:</strong> This website is an educational tool. It is
          not a trading platform or a financial advisor. All market analysis, live trades and insights are for
          educational and informational purposes only. Trading forex, CFDs, cryptocurrencies and Indian
          F&amp;O involves risk, and the value of your trades can go down as well as up. Please trade
          responsibly and only with funds you are comfortable putting at risk. Past results do not guarantee
          future results.
        </p>
      </div>
    </footer>
  );
}
