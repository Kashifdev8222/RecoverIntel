export const goldenRules = [
  {
    title: "Never trust guaranteed profits",
    text: "Every investment involves risk. Guaranteed or risk-free returns are a warning sign, not an opportunity.",
  },
  {
    title: "Verify companies independently",
    text: "Check official corporate and regulatory registers yourself — never rely on documents provided by the company.",
  },
  {
    title: "Never rush financial decisions",
    text: "Take sufficient time to understand the risks. Pressure and deadlines are designed to stop you thinking.",
  },
  {
    title: "Protect your passwords",
    text: "Never disclose financial credentials or verification codes to anyone — including people who claim to help.",
  },
  {
    title: "Avoid unverified remote access",
    text: "Protect your devices and financial accounts. Unfamiliar individuals have no reason to control your computer.",
  },
  {
    title: "Question advance recovery fees",
    text: "Do not pay simply because funds have been promised. Legitimate processes do not require mystery upfront payments.",
  },
  {
    title: "Verify payment recipients",
    text: "Understand who is receiving your money before you send it. Unrelated companies and personal accounts are red flags.",
  },
  {
    title: "Read all contractual terms",
    text: "Understand the service, fees and conditions — including how withdrawals work — before you commit.",
  },
  {
    title: "Seek independent assistance",
    text: "Speak to trusted people or qualified professionals. Discuss significant decisions before making them.",
  },
  {
    title: "Avoid chasing previous losses",
    text: "Further investments may increase financial harm. No new investment can guarantee recovery of lost money.",
  },
];

export function GoldenRules() {
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {goldenRules.map((rule, index) => (
        <li
          key={rule.title}
          className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-base font-extrabold text-teal-300">
            {index + 1}
          </span>
          <div>
            <h3 className="text-base font-bold text-brand-950">{rule.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {rule.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
