// ---------- Marquee ----------
export default function Marquee() {
    return (
      <section className="overflow-hidden border-y border-white/10 mb-0">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="font-grotesk font-medium text-[80px] md:text-[120px] px-8 flex items-center gap-8 uppercase">
              -Wide Ideas!-Wide Ideas!-
              <span className="text-white/30">✦</span>
            </span>
          ))}
        </div>
      </section>
    );
  }
  