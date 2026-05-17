"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Free On-Site Quote", desc: "We visit your property, assess the surfaces, discuss colour choices and provide a written quote — all free." },
  { n: "02", title: "Colour Consultation", desc: "Our team can advise on colour selection or work from your chosen palette. We can arrange sample patches on request." },
  { n: "03", title: "Surface Preparation", desc: "We wash, sand, fill holes and gaps, mask off edges and apply primers — the foundation of a lasting paint job." },
  { n: "04", title: "Professional Application", desc: "Two-coat application using premium paint and professional equipment. Every surface finished to a high standard." },
  { n: "05", title: "Final Inspection", desc: "We do a room-by-room or exterior walkthrough with you to confirm every detail is perfect before we leave." },
  { n: "06", title: "Clean-Up & Handover", desc: "We remove all masking, pack up equipment and leave your property clean and ready to enjoy immediately." },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#1a1a2e]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Painting Process</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">From your first call to final handover — here&apos;s exactly what to expect when you book BrightCoat.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
              <div className="text-3xl font-black text-blue-500/30 mb-3">{s.n}</div>
              <h3 className="text-white font-bold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
