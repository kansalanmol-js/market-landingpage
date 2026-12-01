export default function PropFirmInfo() {
  return (
    // <div className="space-y-4 px-1 leading-relaxed text-(--muted) ">
      <div className="space-y-4 px-1 leading-relaxed text-(--muted) transition-all duration-3000 ease-out starting:-translate-y-3 starting:opacity-0">
      <div>
        <h3 className="font-display mb-1.5 text-md font-bold text-(--ink)">
          What a funded account is
        </h3>
        <p className="text-sm">
          You do not put up the money. The firm does. You trade their account,
          keep most of what you make, and your own loss is limited to what you
          paid for the account.
        </p>
      </div>

      <div>
        <h3 className="font-display mb-1.5 text-sm font-bold text-(--ink)">
          Before you buy one
        </h3>
        <ul className="list-disc space-y-1.5 pl-4 marker:text-(--pink) text-sm">
          <li>
            Start small. A $5K account teaches you the same lesson as a $200K
            one, For less money.
          </li>
          <li>
            Know your daily loss limit before your first trade, not after.
          </li>
          <li>
            Do not trade more than you can afford to lose.
          </li>
          <li>
            Risk under 1% per trade. Challenges are lost by big days, not small
            ones.
          </li>
        </ul>
      </div>
    </div>
  );
}
