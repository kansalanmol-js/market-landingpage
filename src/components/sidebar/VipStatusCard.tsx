import { useState, type FormEvent } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

interface VipStatusCardProps {
  market: "FOREX" | "INDIAN MARKET";
}

function MaskedInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-(--muted)">
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-(--line) bg-[#140b2d]/70 px-3.5 py-2.5 focus-within:border-(--pink)/70">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-(--ink) placeholder:text-(--dim) focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={`Toggle ${label}`}
          className="cursor-pointer pl-2 text-(--dim) hover:text-(--ink)"
        >
          {visible ? <FaEye /> : <FaEyeSlash />}
        </button>
      </div>
    </div>
  );
}

export default function VipStatusCard({ market }: VipStatusCardProps) {
  const { tr } = useLanguage();
  const isIndia = market === "INDIAN MARKET";

  const [broker, setBroker] = useState<"exness" | "Zuperior">("exness");
  const [account, setAccount] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{5,}$/.test(account.trim()) || !email.includes("@")) {
      setFeedback(
        tr(
          isIndia
            ? "Please enter the 10-digit mobile number and the email of your Lemonn account."
            : "Please enter your MT5 account number (digits only) and the email of your trading account."
        )
      );
      return;
    }
    setFeedback(
      tr(
        "Apply for Market Genius VIP in the app with this email and account number."
      )
    );
  };

  return (
    <section className="surface-card bg-(--card)/60 border-(--pink)/50 p-5 animate-pink-boom">
      <h2 className="font-display mb-1 text-md font-bold text-(--ink)">
        {tr("Check my VIP status")}
      </h2>
      <p className="mb-4 text-xs text-(--muted)">
        {tr(
          isIndia
            ? "Enter the mobile number and email of your Lemonn account to see your VIP status."
            : "Enter your MT5 account number and email to see your VIP status."
        )}
      </p>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {!isIndia && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-(--muted)">
              {tr("Your broker")}
            </label>
            <div className="grid grid-cols-2 rounded-full border border-(--line) bg-[#140b2d]/80 p-1 ">
              {(["exness", "Zuperior"] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBroker(b)}
                  // className={`cursor-pointer rounded-full py-1 text-2xl font-bold transition flex justify-center items-center ${
                  //   broker === b
                  //     ? "bg-linear-to-r from-[#ff4c9b] to-[#e748b9] text-white shadow-sm"
                  //     : "text-(--muted) hover:text-(--ink)"
                  // }`}
                  className={`flex h-9 cursor-pointer items-center text-xl justify-center rounded-full leading-none transition ${broker === b
                      ? "bg-linear-to-r from-[#ff4c9b] to-[#e748b9] text-white shadow-[0_0_16px_rgba(255,76,155,0.45)]"
                      : "text-(--muted) hover:text-(--ink)"
                    }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        )}

        <MaskedInput
          label={tr(isIndia ? "Lemonn mobile number" : "MT5 account number")}
          value={account}
          onChange={setAccount}
          placeholder={isIndia ? "10-digit mobile number" : "e.g. 12345678"}
        />

        <MaskedInput
          label={tr(
            isIndia
              ? "Email of your Lemonn account"
              : "Email of your trading account"
          )}
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
        />

        <button type="submit" className="fxbtn w-full cursor-pointer text-sm">
          {tr("Check my status")}
        </button>

        {feedback && (
          <p className="rounded-xl border border-(--line) bg-white/4 p-3 text-xs leading-relaxed text-(--muted)">
            {feedback}
          </p>
        )}
      </form>
    </section>
  );
}
