"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "🪪", title: "VIC Licensed & Insured", desc: "We hold all required Victorian painter registrations and carry full public liability and workers comp insurance." },
  { icon: "🎨", title: "Premium Paint Brands", desc: "We use Dulux, Haymes and Taubmans premium ranges — the right product for every surface and environment." },
  { icon: "🛡️", title: "5-Year Paint Guarantee", desc: "We stand behind our work. If the paint peels, flakes or fails within 5 years, we fix it at no charge." },
  { icon: "🧹", title: "Thorough Prep Work", desc: "We don't skip prep. Proper cleaning, sanding, filling and priming is what makes a paint job last." },
  { icon: "🕐", title: "On Time, Every Time", desc: "We respect your schedule. We show up when we say we will and complete jobs within the agreed timeframe." },
  { icon: "🏠", title: "Residential Specialists", desc: "Homes are our passion. We treat your property with care and leave it cleaner than we found it." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-[#12122a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Why BrightCoat</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Melbourne Chooses Us</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Quality prep, premium paint, meticulous finish — that&apos;s the BrightCoat difference.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="text-3xl mb-4">{r.icon}</div>
              <h3 className="text-white font-bold mb-2">{r.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
