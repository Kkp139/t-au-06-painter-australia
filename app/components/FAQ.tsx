"use client";
import { useState } from "react";

const faqs = [
  { q: "Are you a licensed painter in Victoria?", a: "Yes. BrightCoat Painting holds all required Victorian painter licences and registrations and carries full public liability and workers compensation insurance on every job." },
  { q: "Do you provide free quotes?", a: "Absolutely. We provide free on-site quotes for all painting work. We assess the job in person and send you a detailed written quote within 24–48 hours." },
  { q: "How long does an interior house repaint take?", a: "A standard 3–4 bedroom home interior typically takes 3–5 days, depending on the number of rooms, condition of walls and any feature walls or detailed trims." },
  { q: "What paint brands do you use?", a: "We primarily use Dulux, Haymes and Taubmans premium ranges. We're happy to use a specific brand if you prefer, and can advise on the best product for your surfaces." },
  { q: "Do I need to move furniture before you arrive?", a: "We ask that you remove any small breakables and valuables. Our team will move larger furniture away from walls and cover everything with dust sheets before we start." },
  { q: "Can you help with colour selection?", a: "Yes — our team can advise on colour combinations based on your home's style, lighting and existing fixtures. We can also apply sample patches so you can see colours in situ." },
  { q: "What is your 5-year paint guarantee?", a: "We guarantee all our paint work against peeling, flaking and workmanship failure for 5 years from job completion. If it fails, we come back and fix it at no cost." },
  { q: "Do you paint commercial properties outside business hours?", a: "Yes. For commercial clients we can work evenings, weekends and public holidays to minimise disruption to your business operations. Just let us know your requirements." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#1a1a2e]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">FAQ</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/5 transition-colors">
                <span className="text-white font-semibold text-sm pr-4">{f.q}</span>
                <span className={`text-blue-400 text-xl transition-transform flex-shrink-0 ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-slate-400 text-sm leading-relaxed">{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
