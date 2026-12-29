"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What can I use as collateral?", a: "Items of value such as laptops, smartphones and other electronics. Describe your item in the application and we'll value it." },
  { q: "How much interest will I pay?", a: "It depends on how long you borrow: 15% for 1 week, 25% for 2 weeks, 30% for 3 weeks and 40% for 4 weeks. Use the calculator above to see your exact repayment." },
  { q: "How fast will I get an answer?", a: "Applications are usually reviewed on the same day during business hours (Monday to Friday 08:00–17:00, Saturday 08:00–13:00)." },
  { q: "When do I get my item back?", a: "As soon as your loan is fully repaid. The item is recorded in your loan agreement when you hand it over." },
  { q: "What if I can't pay on the due date?", a: "Talk to us before the due date. The terms for late payment are set out in your loan agreement." },
  { q: "How do I check my application?", a: "Use Track Application in the menu with the details you applied with." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-[#F97316]">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4D] md:text-4xl">Common questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-gray-200 bg-white">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-[#0B1F4D]" aria-expanded={open === i}>
                {f.q}
                <ChevronDown size={20} className={`shrink-0 transition ${open === i ? "rotate-180 text-[#F97316]" : ""}`} />
              </button>
              {open === i && <p className="px-5 pb-5 leading-7 text-gray-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
