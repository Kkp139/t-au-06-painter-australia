"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Claire B.", suburb: "Richmond", stars: 5, text: "BrightCoat painted the entire inside of our Victorian terrace. The attention to detail on the cornices and trims was incredible. We get compliments from everyone who visits." },
  { name: "David M.", suburb: "Brighton", stars: 5, text: "Exterior repaint plus the deck — the house looks like new. They spent a full day on prep before even opening a tin of paint. That's how you know it'll last." },
  { name: "Anita K.", suburb: "Toorak", stars: 5, text: "Used them for our office fitout in Southbank. Two-day job, minimal disruption, immaculate finish. Staff were polite and professional throughout." },
  { name: "Greg T.", suburb: "Hawthorn", stars: 5, text: "Had three quotes — BrightCoat wasn't the cheapest but after talking to them I knew they'd do it right. Couldn't be happier with the result and the 5-year guarantee gives peace of mind." },
  { name: "Yvonne S.", suburb: "Fitzroy", stars: 5, text: "Quick response, clean quote, started on time and finished early. My apartment looks stunning. Will be using them again for the exterior next year." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#1a1a2e]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Testimonials</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Melbourne Clients Say</h2>
          <div className="flex items-center justify-center gap-2 text-blue-400 font-bold text-lg">
            <span>⭐⭐⭐⭐⭐</span>
            <span className="text-slate-300 font-normal text-base">4.9 / 5 on Google — 180+ reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="flex mb-3">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-blue-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.suburb}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
