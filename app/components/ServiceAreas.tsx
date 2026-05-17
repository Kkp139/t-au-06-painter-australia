"use client";
import { motion } from "framer-motion";

const areas = [
  "Melbourne CBD", "Richmond", "Fitzroy", "Collingwood", "Northcote", "Brunswick",
  "St Kilda", "South Yarra", "Toorak", "Brighton", "Hawthorn", "Camberwell",
  "Box Hill", "Doncaster", "Ringwood", "Frankston", "Dandenong", "Moorabbin",
  "Footscray", "Sunshine", "Williamstown", "Werribee", "Craigieburn", "Epping",
];

export default function ServiceAreas() {
  return (
    <section className="py-20 bg-[#12122a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Service Areas</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Serving Melbourne &amp; Surrounds</h2>
          <p className="text-slate-400 max-w-xl mx-auto">We cover the full Melbourne metropolitan area. Not sure if we service your suburb? Give us a call.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="flex flex-wrap justify-center gap-3 mb-10">
          {areas.map((a) => (
            <span key={a} className="bg-white/5 border border-white/10 hover:border-blue-500/40 hover:text-blue-400 text-slate-300 text-sm px-4 py-2 rounded-full transition-colors cursor-default">
              {a}
            </span>
          ))}
        </motion.div>

        <div className="text-center">
          <a href="tel:0391234567" className="inline-block bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl font-bold transition-colors">
            📞 Call (03) 9123 4567
          </a>
        </div>
      </div>
    </section>
  );
}
