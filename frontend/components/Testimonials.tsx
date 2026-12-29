import { Quote } from "lucide-react";
import { testimonials } from "@/frontend/data/testimonials";

// Hidden until real testimonials are added in frontend/data/testimonials.ts
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-[#F97316]">Our clients</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B1F4D] md:text-4xl">What clients say</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 12)} className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-7">
              <Quote className="text-[#F97316]" size={28} />
              <blockquote className="mt-4 leading-7 text-gray-700">“{t.quote}”</blockquote>
              <figcaption className="mt-5">
                <div className="font-bold text-[#0B1F4D]">{t.name}</div>
                {t.role && <div className="text-sm text-gray-500">{t.role}</div>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
