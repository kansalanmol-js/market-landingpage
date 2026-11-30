import { MdTrendingUp } from "react-icons/md";
import { CopyBox, NumberedCard, TelegramPill } from "../ui/MarketBlocks";

const PROP_STEPS = [
  {
    title: "Pick your account",
    sub: "From $5K up to $200K. Choose instant funding if you want to start today, or a 1-step or 2-step challenge if you want the cheaper route.",
  },
  {
    title: "Trade it on MT5",
    sub: "Same platform you already use. Follow the firm's rules on daily loss and overall loss, and keep your risk small.",
  },
  {
    title: "Get paid every Friday",
    sub: "Payouts go out weekly by UPI, bank transfer or crypto. No waiting a month for your money.",
  },
];

const PROP_SPECS = [
  { label: "ACCOUNT SIZES", value: "$5K – $200K" },
  { label: "WAYS IN", value: "Instant · 1-step · 2-step" },
  { label: "PAYOUTS", value: "Every Friday" },
  { label: "PLATFORM", value: "MT5" },
  { label: "GET PAID BY", value: "UPI · Bank · Crypto" },
  { label: "COMMUNITY DISCOUNT", value: "10% with ANISH10" },
];

export default function PropFirmSection() {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-display mb-2 text-3xl font-extrabold text-(--pink) md:text-4xl">
          Funded Friday
        </h2>
        <p className="mb-4 max-w-xl text-base text-(--ink)">
          No capital of your own? Trade a{" "}
          <strong className="font-bold">funded account</strong>. Our community
          gets <strong className="font-bold">10% off</strong> at Funded Friday
          with the code below.
        </p>
        <TelegramPill />
      </div>

      <div className="surface-card p-5">
        <span className="mb-4 inline-block rounded-full bg-gradient-to-r from-[#ff4c9b] to-[#9b55ec] px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-white uppercase">
          10% DISCOUNT FOR OUR COMMUNITY
        </span>

        <div className="mb-4 flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-(--pink)/50 bg-[#160b33] text-(--pink)">
            <MdTrendingUp className="text-4xl" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-(--pink) uppercase">
              PROP FIRM
            </p>
            <h3 className="font-display text-xl font-extrabold text-(--ink) md:text-2xl">
              Don&apos;t have capital?{" "}
              <span className="text-(--pink)">Get Funded Now!!</span>
            </h3>
            <p className="mt-1 text-xs text-(--muted)">
              Pass a challenge or start with instant funding, trade on MT5 and
              get paid every Friday by UPI, bank or crypto.
            </p>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold text-(--ink)">
          {[
            "$5K to $200K accounts",
            "Instant, 1-step, 2-step",
            "Weekly payouts",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-(--line) bg-white/[0.04] px-3 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CopyBox code="ANISH10" badgeText="10% off" />

          <a
            href="https://fundedfriday.com/"
            target="_blank"
            rel="noreferrer"
            className="fxbtn inline-flex items-center justify-center px-5 py-2.5 text-sm"
          >
            Get funded on Funded Friday
          </a>
        </div>

        <p className="mt-2.5 text-xs text-(--dim)">
          Use code ANISH10 at checkout.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {PROP_STEPS.map((step, i) => (
          <NumberedCard
            key={step.title}
            num={i + 1}
            title={step.title}
            subtitle={step.sub}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {PROP_SPECS.map((spec) => (
          <div key={spec.label} className="surface-card p-4">
            <p className="mb-1 text-[10px] font-extrabold tracking-widest text-(--pink) uppercase">
              {spec.label}
            </p>
            <p className="font-display text-sm font-bold text-(--ink)">
              {spec.value}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-(--dim)">
        Funded Friday is a prop firm, not a broker. You trade their capital
        under their rules. Trading carries risk and a challenge fee can be
        lost. This is not financial advice.
      </p>
    </section>
  );
}
