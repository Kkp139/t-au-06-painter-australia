"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "🏠", title: "Interior Painting", desc: "Walls, ceilings, trims, doors and feature walls. We use premium low-VOC paints and leave your home spotless." },
  { icon: "🏡", title: "Exterior Painting", desc: "Full exterior repaints including prep, sugar soap wash, gap filling, priming and top coat application." },
  { icon: "🏢", title: "Commercial Painting", desc: "Offices, retail spaces, strata buildings and warehouses. We work around your business hours to minimise disruption." },
  { icon: "🏗️", title: "New Build Painting", desc: "Working directly with builders on new home and development painting — on-time, on-budget, every time." },
  { icon: "🏘️", title: "Roof Painting", desc: "Concrete tile and metal roof restoration — clean, prime, seal and re-coat to extend roof life by 10+ years." },
  { icon: "🌊", title: "Deck & Fence Staining", desc: "Timber deck and fence oiling, staining and sealing to protect against Melbourne's weather and UV damage." },
  { icon: "🔧", title: "Render & Texture Coat", desc: "Acrylic and texture coatings applied to masonry, brick and rendered surfaces for a fresh, durable finish." },
  { icon: "🪟", title: "Wallpaper Removal", desc: "Old wallpaper stripped, surfaces prepped and freshly painted — ready for a modern, clean interior look." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#12122a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Our Services</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Complete Painting Services</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Interior to exterior, residential to commercial — BrightCoat handles every painting project with professionalism and precision.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-white font-bold mb-2 group-hover:text-blue-400 transition-colors">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="inline-block bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg">
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
