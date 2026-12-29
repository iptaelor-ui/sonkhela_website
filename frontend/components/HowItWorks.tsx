import Link from "next/link";
import { FileText, ShieldCheck, Wallet } from "lucide-react";

const steps = [
  { icon: FileText, title: "Apply online", text: "Fill in a short form with your NRC, phone number and the item you're offering as collateral." },
  { icon: ShieldCheck, title: "We review and value", text: "We check your details and value your item, usually on the same day during business hours." },
  { icon: Wallet, title: "Get your cash", text: "Sign your agreement and receive your money. Your item is returned once the loan is fully repaid." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center md:mb-14">
          <p className="font-semibold uppercase tracking-[0.3em] text-[#F97316]">How it works</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4D] md:text-4xl">Three simple steps</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl border border-gray-200 bg-[#F8FAFC] p-7">
              <span className="absolute right-6 top-5 text-5xl font-extrabold text-[#0B1F4D]/10">{i + 1}</span>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F97316]/10 text-[#F97316]">
                <s.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#0B1F4D]">{s.title}</h3>
              <p className="mt-2 leading-7 text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/apply" className="rounded-xl bg-[#0B1F4D] px-8 py-4 font-semibold text-white transition hover:bg-[#142f69]">Start your application</Link>
          <Link href="/track" className="rounded-xl px-6 py-4 font-semibold text-[#0B1F4D] underline-offset-4 hover:underline">Already applied? Track it →</Link>
        </div>
      </div>
    </section>
  );
}
