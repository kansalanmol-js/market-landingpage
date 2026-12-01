import {
  FaBolt,
  FaCheck,
  FaGamepad,
  FaLaptop,
  FaRupeeSign,
} from "react-icons/fa";
import {
  MdNotificationsNone,
  MdTrackChanges,
  MdTrendingUp,
} from "react-icons/md";
import { useLanguage } from "../../context/LanguageContext";
import HeroTrendGraph, {
  BenefitCard,
  CopyBox,
  NumberedCard,
  TelegramPill,
  ZoomCard,
} from "../ui/MarketBlocks";

const INDIA_BENEFITS = [
  { icon: FaBolt, title: "Live Market Updates", sub: "As the market moves" },
  {
    icon: MdTrackChanges,
    title: "High-conviction setups",
    sub: "Only our strongest ideas",
  },
  {
    icon: MdTrendingUp,
    title: "Market insights",
    sub: "What is moving and why",
  },
  {
    icon: MdNotificationsNone,
    title: "Members-only updates",
    sub: "You hear before anyone else",
  },
];

const GIVEAWAY_PRIZES = [
  { icon: FaGamepad, title: "PS5 + GTA 6", sub: "1 WINNER" },
  { icon: FaLaptop, title: "Laptops", sub: "3 WINNERS" },
  { icon: FaRupeeSign, title: "₹10,000 UPI cash", sub: "10 WINNERS" },
  { icon: FaRupeeSign, title: "₹5,000 UPI cash", sub: "20 WINNERS" },
];

export default function IndianMarketSection() {
  const { tr } = useLanguage();

  return (
    <section className="relative flex flex-col gap-6">
      <HeroTrendGraph />

      <div>
        <p className="mb-4 max-w-xl text-base leading-relaxed text-(--ink) md:text-lg">
          {tr(
            "Indian market VIP is our gift to the community, and it is completely free. Finish the 3 steps below and your VIP access unlocks."
          )}
        </p>
        <TelegramPill />
      </div>

      <div>
        <p className="mb-1 text-xs font-extrabold tracking-[0.18em] text-(--pink) uppercase">
          {tr("Free for every member")}
        </p>
        <h2 className="font-display mb-4 text-xl font-bold text-(--ink) md:text-2xl">
          {tr("Indian Market VIP Benefits")}
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {INDIA_BENEFITS.map((item) => (
            <BenefitCard
              key={item.title}
              icon={item.icon}
              title={tr(item.title)}
              subtitle={tr(item.sub)}
            />
          ))}
        </div>
      </div>

      {/* New Year Giveaway */}
   
      <div className="surface-card border-2 border-cyan-400/40 p-5">
  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
    <span className="rounded-full bg-linear-to-r from-[#ff4c9b] to-[#ff8a4c] px-3.5 py-1 text-sm font-extrabold tracking-wider text-white uppercase">
      NEW YEAR GIVEAWAY
    </span>
    <span className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-white/4 px-3 py-1 text-xs text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-(--green)" />
      1 Dec – 31 Dec · winners on 1 January
    </span>
  </div>

  <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center">
    <div className="flex h-24 w-35 shrink-0 flex-col items-center justify-center rounded-2xl border border-amber-400/35">
      <span className="font-display bg-linear-to-b from-[#ffb84d] via-[#ff9924] to-[#e67300] bg-clip-text text-5xl leading-none font-extrabold text-transparent">
        34
      </span>
      <span className="mt-1.5 text-xs font-extrabold tracking-widest text-amber-300 uppercase">
        WINNERS
      </span>
    </div>
    <div>
      <h3 className="font-display text-2xl font-extrabold text-(--ink) md:text-2xl">
        Indian Market{" "}
        <span className="bg-linear-to-r from-[#ff9e5e] via-[#ff5ca8] to-[#ff2e93] bg-clip-text text-transparent">
          New Year Giveaway
        </span>
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-(--muted)">
        Nothing extra to do. Open your Lemonn account with our link, finish KYC
        and place one F&amp;O trade in December. You are in the draw, and your VIP
        access unlocks too.
      </p>
    </div>
  </div>

  <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {GIVEAWAY_PRIZES.map((prize, idx) => {
      const Icon = prize.icon;
      const isFirst = idx === 0;
      return (
        <div
          key={prize.title}
          className={`surface-card bg-(--card)/60 p-3 py-5 transition-all duration-300 ease-out hover:-translate-y-1 ${
            isFirst
              ? "border-amber-400/65 shadow-[0_0_20px_rgba(251,191,36,0.14)] hover:shadow-[0_14px_30px_-6px_rgba(251,191,36,0.28)]"
              : "hover:shadow-[0_14px_30px_-6px_rgba(255,89,182,0.22)]"
          }`}
        >
          <div
            className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg text-white ${
              isFirst
                ? "bg-linear-to-br from-[#ffb84d] to-[#ff7a29]"
                : "bg-linear-to-br from-[#ff59b6] to-[#9b55ec]"
            }`}
          >
            <Icon className="text-base" />
          </div>
          <p className="text-sm font-bold text-(--ink)">{prize.title}</p>
          <p
            className={`mt-0.5 text-[11px] font-bold ${
              isFirst ? "text-amber-400" : "text-(--pink)"
            }`}
          >
            {prize.sub}
          </p>
        </div>
      );
    })}
  </div>

  <div className="mb-3 flex flex-wrap gap-2 text-sm font-semibold text-(--ink)">
    {[
      { badge: "1", text: "Open Lemonn with our link" },
      { badge: "2", text: "Complete KYC" },
      { badge: "3", text: "Place 1 F&O trade" },
      { badge: "✓", text: "You are in the draw", isDraw: true },
    ].map((step) => (
      <span
        key={step.text}
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${
          step.isDraw
            ? "border-amber-400/50 bg-amber-400/8"
            : "border-(--line) bg-white/4"
        }`}
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-extrabold ${
            step.isDraw
              ? "bg-amber-400 text-[#1c1028]"
              : "bg-linear-to-br from-[#ff59b6] to-[#9b55ec] text-white"
          }`}
        >
          {step.badge}
        </span>
        {step.text}
      </span>
    ))}
  </div>

  <p className="text-xs text-(--dim)">
    Giveaway period 1–31 December 2026. Winners announced on 1 January. F&amp;O
    trading is high risk; trade only with money you can afford to lose.
  </p>
</div>

      {/* 3 Lemonn Steps */}
      <div className="flex flex-col gap-3.5">
        <NumberedCard
          num={1}
          title={tr("Open your Lemonn account")}
          subtitle={tr(
            "Sign up with our referral link. If you install the app yourself, use our referral code."
          )}
        >
          <a
            href="https://lemonn.co.in/"
            target="_blank"
            rel="noreferrer"
            className="fxbtn mb-3 flex w-full items-center justify-center text-sm"
          >
            {tr("Sign up on Lemonn")}
          </a>
          <CopyBox code="bndvnx" />
        </NumberedCard>

        <NumberedCard
          num={2}
          title={tr("Place your first F&O trade")}
          subtitle={tr("Place one F&O trade from your Lemonn account.")}
        >
          <p className="text-xs text-(--dim)">
            {tr(
              "F&O trading is high risk. Trade only with money you can afford to lose."
            )}
          </p>
        </NumberedCard>

        <NumberedCard
          num={3}
          title={tr("Get your VIP access")}
          subtitle={tr(
            "Done steps 1 and 2? Tap Unlock VIP and log in to Lemonn with the OTP. Your VIP channel link shows right after. Not sure yet? Check your status first."
          )}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="https://lemonn.co.in/"
              target="_blank"
              rel="noreferrer"
              className="fxbtn flex items-center justify-center text-sm"
            >
              {tr("Unlock VIP")}
            </a>
            <a
              href="#vip-status"
              className="fxbtn-ghost flex items-center justify-center rounded-xl border border-(--line) bg-[#140b2d]/60 py-2.5 text-sm font-bold text-(--ink)"
            >
              {tr("Check my VIP status")}
            </a>
          </div>
        </NumberedCard>
      </div>

      {/* Zoom Card */}
      <ZoomCard
        eyebrow={tr("Once your VIP is unlocked")}
        title={tr("Join the Indian Market Zoom sessions")}
        subtitle={tr("Register once. Your joining link comes by email.")}
        href="https://zoom.us/"
      />

      {/* Masterclass Card */}
      <div className="surface-card p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-linear-to-r from-[#ff4c9b] to-[#9b55ec] px-3.5 py-1 text-sm font-extrabold tracking-wider text-white uppercase">
            ONLY FOR VIP MEMBERS
          </span>
          <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-sm font-semibold text-amber-300">
            6 December · Live on Zoom
          </span>
        </div>

        <h3 className="font-display mb-1.5 text-xl font-extrabold text-(--ink) md:text-3xl">
          Indian Market Masterclass
        </h3>
        <p className="mb-4 text-md text-(--muted)">
          A live session with our team on where the Indian market is headed and
          how to trade it.
        </p>

        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Market outlook & key opportunities",
            "A practical trading approach",
            "Risk & trade management",
            "Key learnings to improve your trading",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 justify-start surface-card bg-(--card)/60 p-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-6px_rgba(255,89,182,0.22)]"
            >
              <FaCheck className="mt-0.5 shrink-0 text-(--pink)" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <a
          href="https://zoom.us/"
          target="_blank"
          rel="noreferrer"
          className="fxbtn flex w-full items-center justify-center text-sm"
        >
          Register for the masterclass
        </a>
      </div>
    </section>
  );
}
