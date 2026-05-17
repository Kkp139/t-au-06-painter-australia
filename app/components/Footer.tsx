export default function Footer() {
  return (
    <footer className="bg-[#0d0d1f] border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="text-xl font-bold text-white mb-3">Bright<span className="text-blue-400">Coat</span> Painting</div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Melbourne&apos;s trusted licensed painters for interior, exterior and commercial painting. VIC licensed, fully insured, 5-year paint guarantee. Serving Melbourne metro since 2006.
            </p>
            <a href="tel:0391234567" className="inline-block bg-blue-500 hover:bg-blue-400 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors">
              📞 (03) 9123 4567
            </a>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Interior Painting", "Exterior Painting", "Commercial Painting", "New Build Painting", "Roof Painting", "Deck & Fence Staining", "Render & Texture", "Wallpaper Removal"].map((s) => (
                <li key={s}><a href="#services" className="hover:text-blue-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>📞 <a href="tel:0391234567" className="hover:text-blue-400">(03) 9123 4567</a></li>
              <li>📧 <a href="mailto:info@brightcoatpainting.com.au" className="hover:text-blue-400">info@brightcoatpainting.com.au</a></li>
              <li>📍 Serving Melbourne Metro &amp; Surrounds</li>
              <li>🕐 Mon–Sat: 7am–5pm</li>
            </ul>
            <div className="mt-4 space-y-1 text-xs text-slate-500">
              <p>✓ VIC Licensed &amp; Insured</p>
              <p>✓ Free Written Quotes</p>
              <p>✓ 5-Year Paint Guarantee</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} BrightCoat Painting. All rights reserved.</p>
          <p>Melbourne, Victoria</p>
        </div>
      </div>
    </footer>
  );
}
