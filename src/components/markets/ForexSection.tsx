import { useState, type ReactNode } from "react";
import { FaApple, FaCheck, FaGooglePlay } from "react-icons/fa";
import {
  MdArrowDownward,
  MdKeyboardArrowDown,
  MdLocationOn,
  MdNotificationsNone,
  MdTrendingUp,
  MdVideocam,
} from "react-icons/md";
import { useLanguage } from "../../context/LanguageContext";
import {
  BenefitCard,
  CopyBox,
  TelegramPill,
  ZoomCard,
} from "../ui/MarketBlocks";

type Broker = "Exness" | "Zuperior";

const BROKER_PILLS = [
  {
    label: "Zuperior",
    href: "https://dashboard.zuperior.com/login?referralCode=ANISH&utm_source=website&utm_medium=social&utm_campaign=referral",
    className:
      "bg-gradient-to-r from-[#7B3BEA] to-[#9065FF] text-white hover:brightness-110",
  },
  {
    label: "exness",
    href: "https://one.exnessonelink.com/a/anish",
    className: "bg-[#FFDE02] text-[#120a2a] hover:brightness-105",
  },
];

const BENEFITS = [
  {
    icon: MdTrendingUp,
    title: "VIP trades",
    subtitle: "Posted live in the Market Genius app",
  },
  {
    icon: MdVideocam,
    title: "Zoom sessions with Anish Sir",
    subtitle: "Exclusive to VIP members",
  },
  {
    icon: MdLocationOn,
    title: "Dubai offline event",
    subtitle: "VIP entry",
  },
  {
    icon: MdNotificationsNone,
    title: "New benefits first",
    subtitle: "Members hear before anyone else",
  },
];

const BROKERS: Record<Broker, { register: string; deposit: string; code: string }> = {
  Exness: {
    register: "https://one.exnessonelink.com/a/anish",
    deposit: "https://my.exness.com/accounts/deposit",
    code: "https://one.exnessonelink.com/a/anish",
  },
  Zuperior: {
    register:
      "https://dashboard.zuperior.com/login?referralCode=ANISH&utm_source=website&utm_medium=social&utm_campaign=referral",
    deposit: "https://dashboard.zuperior.com/",
    code: "ANISH",
  },
};

function StepItem({
  num,
  title,
  subtitle,
  isOpen,
  onToggle,
  children,
}: {
  num: number;
  title: string;
  subtitle: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="surface-card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff59b6] to-[#9b55ec] text-sm font-extrabold text-white">
            {num}
          </span>
          <div>
            <p className="text-base font-bold text-(--ink)">{title}</p>
            <p className="text-xs text-(--muted)">{subtitle}</p>
          </div>
        </div>
        <MdKeyboardArrowDown
          className={`shrink-0 text-2xl text-(--muted) transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-(--line) px-5 pt-4 pb-5">
          {children}
        </div>
      )}
    </div>
  );
}

export default function ForexSection() {
  const { tr } = useLanguage();
  const [openStep, setOpenStep] = useState(1);
  const [broker, setBroker] = useState<Broker>("Exness");
  const [showPartner, setShowPartner] = useState(false);

  const toggle = (n: number) => setOpenStep((prev) => (prev === n ? 0 : n));

  return (
    <div className="flex flex-col gap-6">
      {/* Hero */}
      <section className="relative overflow-hidden py-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 120"
          className="pointer-events-none absolute top-0 right-0 h-32 w-80 opacity-45"
          fill="none"
        >
          <defs>
            <linearGradient id="heroLine" x1="0" y1="120" x2="420" y2="10">
              <stop offset="0%" stopColor="#ff8a4c" stopOpacity="0" />
              <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M10 108 L75 94 L125 99 L185 72 L240 78 L305 42 L355 48 L404 16"
            stroke="url(#heroLine)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="404" cy="16" r="5" fill="#fde047" opacity="0.9" />
          <circle cx="404" cy="16" r="11" stroke="#fde047" strokeOpacity="0.35" />
        </svg>

        <p className="relative z-10 mb-5 max-w-xl text-base leading-relaxed text-(--ink) md:text-lg">
          {tr(
            "VIP is our gift to the community, and it is completely free. Finish the 3 steps below and your VIP access unlocks."
          )}
        </p>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <TelegramPill />
          {BROKER_PILLS.map((pill) => (
            <a
              key={pill.label}
              href={pill.href}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 ${pill.className}`}
            >
              {pill.label}
            </a>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section>
        <p className="mb-1 text-xs font-extrabold tracking-[0.18em] text-(--pink) uppercase">
          {tr("Free for every member")}
        </p>
        <h2 className="font-display mb-4 text-xl font-bold text-(--ink) md:text-2xl">
          {tr("VIP Exclusive Benefits")}
        </h2>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {BENEFITS.map((item) => (
            <BenefitCard
              key={item.title}
              icon={item.icon}
              title={tr(item.title)}
              subtitle={tr(item.subtitle)}
            />
          ))}
        </div>

        <a
          href="#steps"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-(--pink) transition hover:underline hover:underline-offset-4"
        >
          <span>{tr("Unlock all of this in 3 simple steps")}</span>
          <MdArrowDownward className="text-base" />
        </a>
      </section>

      {/* 3-Step Accordion */}
      <section id="steps" className="flex flex-col gap-3.5">
        <StepItem
          num={1}
          title={tr("Open your trading account")}
          subtitle={tr(
            "Open a new account, or move your Exness or Zuperior account under our link"
          )}
          isOpen={openStep === 1}
          onToggle={() => toggle(1)}
        >
          <p className="mb-2 text-[11px] font-extrabold tracking-[0.16em] text-(--dim) uppercase">
            {tr("Select broker")}
          </p>

          <div className="mb-4 grid grid-cols-2 rounded-xl border border-(--line) bg-[#140b2d]/70 p-1">
            {(["Exness", "Zuperior"] as Broker[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setBroker(b);
                  setShowPartner(false);
                }}
                className={`cursor-pointer rounded-lg py-2 text-sm font-bold transition ${
                  broker === b
                    ? "bg-gradient-to-r from-[#ff4c9b] to-[#9b55ec] text-white"
                    : "text-(--muted) hover:text-(--ink)"
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BROKERS[broker].register}
              target="_blank"
              rel="noreferrer"
              className="fxbtn inline-flex items-center px-5 py-2.5 text-sm"
            >
              {tr("New Registration")}
            </a>
            <button
              type="button"
              onClick={() => setShowPartner((p) => !p)}
              className="cursor-pointer rounded-xl border border-(--line) bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-(--ink) hover:border-(--pink)/60"
            >
              {tr(`Already on ${broker}? Change Partner`)}
            </button>
          </div>

          {showPartner && (
            <div className="mt-4 rounded-xl border border-(--line) bg-[#140b2d]/70 p-4 text-xs text-(--muted)">
              <p className="mb-2">
                {broker === "Exness"
                  ? tr("Log in to Exness and open the live chat (bottom right).")
                  : `${tr("Log in to Zuperior and open")} Profile → IB.`}
              </p>
              <CopyBox code={BROKERS[broker].code} dashedPink={false} />
            </div>
          )}
        </StepItem>

        <StepItem
          num={2}
          title={tr("Fund your account")}
          subtitle={tr("Keep $15 or more of your own money in it")}
          isOpen={openStep === 2}
          onToggle={() => toggle(2)}
        >
          <div className="flex flex-wrap gap-3">
            <a
              href={BROKERS.Exness.deposit}
              target="_blank"
              rel="noreferrer"
              className="fxbtn inline-flex items-center px-5 py-2.5 text-sm"
            >
              {tr("Deposit on Exness")}
            </a>
            <a
              href={BROKERS.Zuperior.deposit}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-xl border border-(--line) bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-(--ink) hover:border-(--pink)/60"
            >
              {tr("Deposit on Zuperior")}
            </a>
          </div>
        </StepItem>

        <StepItem
          num={3}
          title={tr("Apply in the Market Genius app")}
          subtitle={tr("Install the app, then tap Apply for VIP Access")}
          isOpen={openStep === 3}
          onToggle={() => toggle(3)}
        >
          <ul className="mb-4 space-y-1.5 text-xs text-(--muted)">
            {[
              "Your Exness or Zuperior account is under our referral",
              "Your MT5 account balance is $15 or more",
              "Your account has regular trading activity",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FaCheck className="shrink-0 text-(--green)" />
                <span>{tr(item)}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-[#160b33] px-4 py-2 text-xs font-bold text-(--ink)"
            >
              <FaGooglePlay /> Android
            </a>
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-[#160b33] px-4 py-2 text-xs font-bold text-(--ink)"
            >
              <FaApple /> iPhone
            </a>
          </div>
        </StepItem>
      </section>

      {/* Zoom */}
      <ZoomCard
        eyebrow={tr("Once you are approved")}
        title={tr("Join the Zoom sessions with Anish Sir")}
        subtitle={tr("Register once. Your joining link comes by email.")}
        statusText={tr("Next Zoom Session: announcement soon")}
        href="https://zoom.us/meeting/register/1aG8JFJ5QjmKliXCcAY7yg"
        note={tr(
          "Approval: once you apply for VIP in the app and register for Zoom, our team checks your account and approves you soon. If it is not approved, you get an email with the reason."
        )}
      />
    </div>
  );
}
