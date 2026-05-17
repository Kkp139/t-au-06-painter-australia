"use client";
import { motion } from "framer-motion";

const projects = [
  { title: "Richmond Victorian Terrace", type: "Interior + Exterior Repaint", color: "from-blue-900 to-indigo-900", tag: "Residential" },
  { title: "Southbank Commercial Office", type: "Full Office Interior", color: "from-slate-800 to-slate-700", tag: "Commercial" },
  { title: "Brighton Weatherboard Home", type: "Exterior + Deck Stain", color: "from-teal-900 to-emerald-900", tag: "Exterior" },
  { title: "Docklands Apartment Tower", type: "Strata Common Areas", color: "from-indigo-900 to-purple-900", tag: "Strata" },
  { title: "Toorak New Build", type: "Full New Build Paint Package", color: "from-amber-900 to-orange-900", tag: "New Build" },
  { title: "Fitzroy Roof Restoration", type: "Concrete Tile Roof Repaint", color: "from-red-900 to-rose-900", tag: "Roof" },
];

export default function RecentWork() {
  return (
    <section id="work" className="py-20 bg-[#1a1a2e]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Recent Work</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projects We&apos;re Proud Of</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A sample of recent painting projects completed across Melbourne metro and inner suburbs.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/30 transition-all group">
              <div className={`bg-gradient-to-br ${p.color} h-44 flex items-center justify-center`}>
                <span className="text-5xl">🎨</span>
              </div>
              <div className="bg-white/5 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">{p.tag}</span>
                </div>
                <h3 className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">{p.title}</h3>
                <p className="text-slate-400 text-sm">{p.type}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
