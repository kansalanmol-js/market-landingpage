import { useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaCheck, FaCopy, FaTelegramPlane } from "react-icons/fa";
import { MdVideocam } from "react-icons/md";
import { useLanguage } from "../../context/LanguageContext";

export function TelegramPill() {
  return (
    <a
      href="https://t.me/boomingbullscompany"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-3 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110"
    >
      <FaTelegramPlane className="text-base" />
      <span>Free Telegram</span>
    </a>
  );
}

export function BenefitCard({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: IconType;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="surface-card flex items-center gap-3.5 px-4 py-3.5 transition duration-200 hover:border-(--pink)/70 hover:bg-(--pink)/10 hover:-translate-y-0.5 hover:ring-1 hover:ring-(--pink)/90">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#ff59b6] to-[#9b55ec] text-white">
        <Icon className="text-lg" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-(--ink)">{title}</p>
        <p className="text-xs text-(--muted)">{subtitle}</p>
      </div>
    </div>
  );
}

export function NumberedCard({
  num,
  title,
  subtitle,
  children,
}: {
  num: number;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <div className="surface-card p-5">
      <div className={`flex items-start gap-3.5 ${children ? "mb-3" : ""}`}>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-[#ff59b6] to-[#9b55ec] text-sm font-extrabold text-white">
          {num}
        </span>
        <div>
          <p className="text-base font-bold text-(--ink)">{title}</p>
          <p className="text-sm text-(--muted)">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function CopyBox({
  code,
  badgeText,
  dashedPink = true,
}: {
  code: string;
  badgeText?: string;
  dashedPink?: boolean;
}) {
  const { tr } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`flex flex-1 items-center justify-between gap-2 rounded-xl px-4 py-3 ${dashedPink
        ? "border border-dashed border-(--pink)/50 bg-[#140b2d]/70"
        : "border border-(--line) bg-black/30"
        }`}
    >
      <code className="truncate text-lg font-bold text-(--ink)">{code}</code>
      <div className="flex shrink-0 items-center gap-2.5">
        {badgeText && (
          <span className="text-xs text-(--pink)">{badgeText}</span>
        )}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-(--pink) px-3 py-1 text-xs font-bold text-white"
        >
          {copied ? <FaCheck /> : <FaCopy />}
          {copied ? "Copied" : tr("Copy")}
        </button>
      </div>
    </div>
  );
}

export function ZoomCard({
  eyebrow,
  title,
  subtitle,
  href,
  statusText,
  note,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  href: string;
  statusText?: string;
  note?: string;
}) {
  const { tr } = useLanguage();

  return (
    <section className="rounded-2xl border border-dashed border-(--pink)/45 bg-white/3 p-5 backdrop-blur-md">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#ff59b6] to-[#9b55ec] text-(--white)">
            <MdVideocam className="text-xl" />
          </div>

          <div>
            <p className="mb-1 text-[11px] font-extrabold tracking-[0.18em] text-(--pink) uppercase">
              {eyebrow}
            </p>
            <h3 className="font-display text-base font-bold text-(--ink)">
              {title}
            </h3>
            <p className="mt-0.5 text-xs text-(--muted)">{subtitle}</p>
            {statusText && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-(--pink)/50 bg-[#2a1236]/75 px-3 py-1 text-[12px] font-bold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff59b6]" />
                {statusText}
              </span>
            )}
          </div>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="fxbtn inline-flex shrink-0 items-center justify-center px-5 py-2.5 text-sm"
        >
          {tr("Register for Zoom")}
        </a>
      </div>

      {note && (
        <p className="mt-4 border-t border-(--line) pt-3 text-sm leading-relaxed text-(--dim)">
          {note}
        </p>
      )}
    </section>
  );
}




interface HeroTrendGraphProps {
  className?: string;
}

export default function HeroTrendGraph({
  className = "-top-27 right-0 h-70 w-95",
}: HeroTrendGraphProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 120"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient
          id="heroLine"
          x1="0"
          y1="120"
          x2="420"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9a5b2f" stopOpacity="0.12" />
          <stop offset="50%" stopColor="#c67d3b" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#e09b4c" stopOpacity="0.98" />
        </linearGradient>

        <linearGradient
          id="heroFill"
          x1="0"
          y1="16"
          x2="0"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#c67d3b" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#c67d3b" stopOpacity="0" />
        </linearGradient>

        <pattern
          id="heroGrid"
          width="42"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="42"
            y1="0"
            x2="42"
            y2="120"
            stroke="#ffffff"
            strokeOpacity="0.04"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect x="0" y="0" width="420" height="120" fill="url(#heroGrid)" />

      <path
        d="M10 108 L75 94 L125 99 L185 72 L240 78 L305 42 L355 48 L404 16 L404 120 L10 120 Z"
        fill="url(#heroFill)"
      />

      <path
        d="M10 108 L75 94 L125 99 L185 72 L240 78 L305 42 L355 48 L404 16"
        stroke="url(#heroLine)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="404" cy="16" r="5" fill="#e09b4c" opacity="0.95" />
      <circle cx="404" cy="16" r="11" stroke="#e09b4c" strokeOpacity="0.4" />
    </svg>
  );
}