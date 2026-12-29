import { BadgeCheck, Lock, Percent, MapPin, IdCard, Smartphone, Laptop } from "lucide-react";

const reasons = [
  { icon: BadgeCheck, title: "PACRA registered", text: "A registered Zambian microfinance business, not an informal lender." },
  { icon: Percent, title: "Clear rates", text: "You see the full interest before you apply. No surprises in your agreement." },
  { icon: Lock, title: "Your item kept safe", text: "Collateral is stored securely and handed back when you finish paying." },
  { icon: MapPin, title: "Close to campus", text: "Serving students and staff at UNZA, Mulungushi, UNILUS, NIPA and across Lusaka." },
];

const needs = [
  { icon: IdCard, text: "Your NRC (National Registration Card)" },
  { icon: Smartphone, text: "An active phone number" },
  { icon: Laptop, text: "A valuable item as collateral, e.g. a laptop or smartphone" },
];

export default function WhySonkhela() {
  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <p className="font-semibold uppercase tracking-[0.3em] text-[#F97316]">Why Sonkhela</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4D] md:text-4xl">A lender you can trust</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F4D] text-white"><r.icon size={20} /></div>
                <div>
                  <h3 className="font-bold text-[#0B1F4D]">{r.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-[#0B1F4D] p-8 text-white lg:col-span-2">
          <h3 className="text-2xl font-bold">What you need</h3>
          <ul className="mt-6 space-y-4">
            {needs.map((n) => (
              <li key={n.text} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F97316]"><n.icon size={18} /></span>
                <span className="leading-7 text-white/90">{n.text}</span>
              </li>
            ))}
          </ul>
          <a href="/apply" className="mt-8 block rounded-xl bg-[#F97316] py-4 text-center font-semibold transition hover:bg-[#EA580C]">Apply now</a>
        </div>
      </div>
    </section>
  );
}
