import { FaStar } from "react-icons/fa";
import { MdCampaign } from "react-icons/md";
import { useLanguage } from "../../context/LanguageContext";
import HeroTrendGraph, { BenefitCard, NumberedCard, TelegramPill } from "../ui/MarketBlocks";

export default function CryptoSection() {
  const { tr } = useLanguage();

  return (
    <section className="relative flex flex-col gap-6">

      <HeroTrendGraph />

      <div>
        <p className="mb-4 max-w-xl text-base leading-relaxed text-(--ink) md:text-xl">
          {tr(
            "Our dedicated Crypto VIP Community is coming soon. Get ready now: open your Coinbase account and join our free Crypto Telegram."
          )}
        </p>
        <TelegramPill />
      </div>

      <div>
        <p className="mb-1 text-xs font-extrabold tracking-[0.18em] text-(--pink) uppercase">
          {tr("Coming soon")}
        </p>
        <h2 className="font-display mb-4 text-xl font-bold text-(--ink) md:text-2xl">
          Crypto VIP Community
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <BenefitCard
            icon={MdCampaign}
            title={tr("Free Crypto Telegram")}
            subtitle={tr("Market guidance and learning, open now")}
          />
          <BenefitCard
            icon={FaStar}
            title={tr("Dedicated Crypto VIP")}
            subtitle={tr("Coming soon for members")}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        <NumberedCard
          num={1}
          title={tr("Open your Coinbase account")}
          subtitle={tr("Sign up with our link to get started with crypto.")}
        >
          <a
            href="https://www.coinbase.com/"
            target="_blank"
            rel="noreferrer"
            className="fxbtn flex w-full items-center justify-center text-sm"
          >
            {tr("Sign up on Coinbase")}
          </a>
        </NumberedCard>

        <NumberedCard
          num={2}
          title={tr("Join our free Crypto Telegram")}
          subtitle={tr(
            "Free market guidance and learning while the VIP community gets ready."
          )}
        >
          <a
            href="https://t.me/boomingbullscompany"
            target="_blank"
            rel="noreferrer"
            className="fxbtn-ghost surface-card flex w-full items-center justify-center   py-2.5 text-sm font-bold text-(--ink)"
          >
            {tr("Join Crypto Telegram")}
          </a>
        </NumberedCard>

        <NumberedCard
          num={3}
          title="Crypto VIP Community"
          subtitle={tr(
            "Members in the Crypto Telegram hear first when it opens."
          )}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-0.5 text-[11px] font-bold text-amber-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            {tr("Coming soon")}
          </span>
        </NumberedCard>
      </div>
    </section>
  );
}
