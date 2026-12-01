import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";
import type { MarketType } from "../MarketTabs";

const HELP_COPY: Record<MarketType, string> = {
  FOREX:
    "Our team helps with referral changes, VIP access and Zoom approval.",
  CRYPTO:
    "Questions about crypto or the Coinbase sign-up? Our team is here to help.",
  "INDIAN MARKET":
    "Questions about Lemonn or unlocking VIP? Our team is here to help.",
  "PROP FIRM":
    "Questions about Funded Friday or the ANISH10 discount? Our team is here to help.",
};

export default function HelpCard({ market }: { market: MarketType }) {
  const { tr } = useLanguage();

  return (
    <section className="px-1 border-t border-(--line) pt-4">
      <h2 className="font-display mb-1 text-base font-bold text-(--ink)">
        {tr("Need help?")}
      </h2>
      <p className="mb-3 text-xs leading-relaxed text-(--muted)">
        {tr(HELP_COPY[market])}
      </p>
      <a
        href="https://wa.me/918109808849"
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-(--wa) px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
      >
        <FaWhatsapp className="text-lg" />
        <span>{tr("Message us on WhatsApp")}</span>
      </a>
    </section>
  );
}
