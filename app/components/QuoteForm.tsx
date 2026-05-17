"use client";
import { useState } from "react";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#12122a]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-blue-500/15 border border-blue-500/30 rounded-full px-4 py-1 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">Free Quote</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get Your Free Painting Quote</h2>
          <p className="text-slate-400">Tell us about your project and we&apos;ll be in touch within 24 hours to arrange a free on-site assessment.</p>
        </div>

        {submitted ? (
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-10 text-center">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-white font-bold text-xl mb-2">Quote Request Received!</h3>
            <p className="text-slate-300">Thanks for reaching out. We&apos;ll call you within 24 hours to arrange your free site visit.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Full Name *</label>
                <input required type="text" placeholder="Your name" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Phone *</label>
                <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60" />
              </div>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Email</label>
              <input type="email" placeholder="your@email.com" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Suburb *</label>
              <input required type="text" placeholder="e.g. Richmond" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Type of Work *</label>
              <select required className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select work type</option>
                <option>Interior Painting</option>
                <option>Exterior Painting</option>
                <option>Interior + Exterior</option>
                <option>Commercial Painting</option>
                <option>New Build Painting</option>
                <option>Roof Painting</option>
                <option>Deck / Fence Staining</option>
                <option>Render / Texture Coat</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Approximate Size</label>
              <select className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select size</option>
                <option>1–2 rooms</option>
                <option>3–4 rooms</option>
                <option>Whole house (interior)</option>
                <option>Whole house (exterior)</option>
                <option>Full house (in + out)</option>
                <option>Commercial small (&lt;200m²)</option>
                <option>Commercial large (200m²+)</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Additional Details</label>
              <textarea rows={3} placeholder="Any specific requirements, access notes, timeframes..." className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60 resize-none" />
            </div>
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-400 text-white py-4 rounded-xl font-bold text-base transition-colors shadow-lg">
              Request Free Quote
            </button>
            <p className="text-center text-slate-500 text-xs">Or call us: <a href="tel:0391234567" className="text-blue-400 hover:underline">(03) 9123 4567</a></p>
          </form>
        )}
      </div>
    </section>
  );
}
