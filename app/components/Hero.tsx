"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a1a2e]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#12122a] to-[#0d0d1f]" />
      <div className="absolute top-24 right-16 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-300 text-xs font-semibold tracking-wider uppercase">Licensed Painter · Melbourne &amp; VIC</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Premium Painting
              <span className="block text-blue-400">Done Right</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              BrightCoat Painting — Melbourne&apos;s trusted licensed painters for interior, exterior, commercial and roof painting. Fully insured, 5-year paint guarantee, 18+ years experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-7 py-4 rounded-xl font-bold text-base transition-all shadow-lg">
                Get Free Quote
              </a>
              <a href="tel:0391234567" className="flex items-center justify-center gap-2 border border-slate-400 text-slate-200 hover:bg-white hover:text-[#1a1a2e] px-7 py-4 rounded-xl font-bold text-base transition-all">
                📞 (03) 9123 4567
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5"><span className="text-blue-400">✓</span> VIC Licensed Painter</span>
              <span className="flex items-center gap-1.5"><span className="text-blue-400">✓</span> Fully Insured</span>
              <span className="flex items-center gap-1.5"><span className="text-blue-400">✓</span> 5-Year Guarantee</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-5 mb-6">
                {[
                  { v: "18+", l: "Years Experience" },
                  { v: "1200+", l: "Homes Painted" },
                  { v: "5yr", l: "Paint Guarantee" },
                  { v: "5★", l: "Google Rating" },
                ].map((s, i) => (
                  <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, ease: "easeOut" as const }}
                    className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-2xl font-bold text-blue-400 mb-1">{s.v}</div>
                    <div className="text-slate-400 text-xs">{s.l}</div>
                  </motion.div>
                ))}
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
                <p className="text-blue-300 font-semibold text-sm mb-2">🎨 Free On-Site Quote</p>
                <p className="text-slate-300 text-sm mb-3">We come to you, assess the job and provide a detailed written quote — no obligation, no call centres.</p>
                <a href="#contact" className="w-full block text-center bg-blue-500 hover:bg-blue-400 text-white py-3 rounded-xl font-bold text-sm transition-colors">
                  Book Free Quote
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
