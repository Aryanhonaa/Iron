export default function DownMarquee() {
    return (
      <section className="py-14 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="font-grotesk font-medium text-[80px] md:text-[120px] px-8 flex items-center gap-8 uppercase">
              -Let's Dive In- -Let's Dive In-
             
            </span>
          ))}
        </div>
      </section>
    );
  }