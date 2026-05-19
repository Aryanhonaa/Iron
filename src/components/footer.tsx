export default function Footer() {
    return (
      <footer className="px-6 lg:px-12 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-grotesk font-bold text-2xl">TRIONN<span className="text-white/40">©</span></div>
            <p className="mt-4 text-sm text-white/50 max-w-xs">An independent digital studio. Working worldwide from Lisbon & Berlin.</p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm font-grotesk">
            {[
              ["Navigate", ["Work", "Studio", "Services", "Contact"]],
              ["Social", ["Instagram", "Dribbble", "LinkedIn", "Are.na"]],
              ["Contact", ["hello@trionn.studio", "+351 000 000", "Lisbon · Berlin"]],
            ].map(([title, items]) => (
              <div key={title as string}>
                <div className="text-xs uppercase tracking-[0.25em] text-white/40 mb-5">{title as string}</div>
                <ul className="space-y-2">
                  {(items as string[]).map((it) => (
                    <li key={it}><a href="#" className="relative inline-block hover:text-white text-white/70 transition">{it}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-[1600px] mx-auto mt-16 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-grotesk">
          <span>© {new Date().getFullYear()} TRIONN Studio</span>
          <span>All rights reserved</span>
        </div>
      </footer>
    );
  }