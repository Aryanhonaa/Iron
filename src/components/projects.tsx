import { useRef,useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


export default function Projects() {
    const ref = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
      const ctx = gsap.context(() => {
        // MASTER TIMELINE
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        });
  
        // CARD 1
        tl.fromTo(
          ".card-1",
          {
            x: -300,
            y: -200,
            rotate: -15,
            opacity: 0,
            scale: 0.7,
          },
          {
            x: 0,
            y: 0,
            rotate: -2,
            opacity: 1,
            scale: 1,
            duration: 1.6,
            ease: "expo.out",
          }
        );
  
        // CARD 2
        tl.fromTo(
          ".card-2",
          {
            x: 300,
            y: -200,
            rotate: 12,
            opacity: 0,
            scale: 0.7,
          },
          {
            x: 0,
            y: 0,
            rotate: 2,
            opacity: 1,
            scale: 1,
            duration: 1.6,
            ease: "expo.out",
          },
          "-=1.25"
        );
  
        // CARD 3
        tl.fromTo(
          ".card-3",
          {
            x: -250,
            y: 250,
            rotate: -12,
            opacity: 0,
            scale: 0.7,
          },
          {
            x: 0,
            y: 0,
            rotate: 0,
            opacity: 1,
            scale: 1,
            duration: 1.6,
            ease: "expo.out",
          },
          "-=1.3"
        );
  
        // CENTER DOT
        tl.fromTo(
          ".center-dot",
          {
            scale: 0,
          },
          {
            scale: 1,
            duration: 1,
            ease: "elastic.out(1,0.4)",
          },
          "-=0.8"
        );
  
        // FLOATING TALK BADGE
        gsap.fromTo(
          ".talk-badge",
          {
            rotate: -50,
            y: 120,
            opacity: 0,
            scale: 0.6,
          },
          {
            rotate: -18,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.8,
            ease: "expo.out",
            scrollTrigger: {
              trigger: ".talk-badge",
              start: "top 90%",
            },
          }
        );
  
        // HOVER EFFECTS
        gsap.utils.toArray(".stat-card").forEach((card: any) => {
            card.addEventListener("mouseenter", () => {
              gsap.to(card, {
                y: -40,
                scale: 1.03,
                duration: 0.5,
                ease: "power3.out",
                backgroundColor: "rgba(255, 163, 58, 0.98)", // ✨ brighter bg
                borderColor: "rgba(255,255,255,0.35)",
                boxShadow: "0 0 40px rgba(255,255,255,0.12)",
              });
            });
          
            card.addEventListener("mouseleave", () => {
              gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.5,
                ease: "power3.out",
                backgroundColor: "rgba(255,255,255,0.04)", // back to normal
                borderColor: "rgba(255,255,255,0.10)",
                boxShadow: "0 0 0px rgba(255,255,255,0)",
              });
            });
          });
      }, ref);
  
      return () => ctx.revert();
    }, []);
  
    return (
      <section
        ref={ref}
        className="relative overflow-hidden bg-black py-28 md:py-36"
      >
        {/* NOISE */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />
  
        {/* GRADIENT BLUR */}
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-white/5 blur-[140px]" />
  
        <div className="max-w-[1500px] mx-auto px-5 md:px-10 relative z-10">
          {/* TOP BAR */}
       
  
          {/* GRID */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* CARD 1 */}
            <div
              className="
                stat-card card-1
                relative
                h-[380px]
                rounded-[38px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10 md:p-14
                overflow-hidden
              "
            >
              {/* LIGHT */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] to-transparent" />
  
              <div className="relative z-10 flex h-full flex-col justify-between">
                <h2 className="text-[120px] leading-none font-black tracking-[-8px] text-white">
                  50+
                </h2>
  
                <div className="text-right leading-[0.85]">
                  <div className="text-[54px] font-black uppercase text-white">
                    Awards &
                  </div>
  
                  <div className="text-[54px] font-black uppercase text-white/85">
                    Recognition
                  </div>
                </div>
              </div>
            </div>
  
            {/* CARD 2 */}
            <div
              className="
                stat-card card-2
                relative
                md:mt-32
                h-[380px]
                rounded-[38px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10 md:p-14
                overflow-hidden
              "
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] to-transparent" />
  
              <div className="relative z-10 flex h-full flex-col justify-between">
                <h2 className="text-[120px] leading-none font-black tracking-[-8px] text-white">
                  900+
                </h2>
  
                <div className="text-right leading-[0.85]">
                  <div className="text-[54px] font-black uppercase text-white">
                    Projects
                  </div>
  
                  <div className="text-[54px] font-black uppercase text-white/85">
                    Completed
                  </div>
                </div>
              </div>
            </div>
  
            {/* CARD 3 */}
            <div
              className="
                stat-card card-3
                relative
                h-[380px]
                rounded-[38px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10 md:p-14
                overflow-hidden
              "
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] to-transparent" />
  
              <div className="relative z-10 flex h-full flex-col justify-between">
                <h2 className="text-[120px] leading-none font-black tracking-[-8px] text-white">
                  20+
                </h2>
  
                <div className="text-right leading-[0.85]">
                  <div className="text-[54px] font-black uppercase text-white">
                    Creative
                  </div>
  
                  <div className="text-[54px] font-black uppercase text-white/85">
                    Minds
                  </div>
                </div>
              </div>
            </div>
  
            {/* EMPTY AREA */}
            <div className="relative hidden md:block">
              {/* TALK BADGE */}
              <div
                className="
                  talk-badge
                  absolute
                  bottom-0
                  right-10
                  w-[200px]
                  h-[200px]
                  rounded-full
                  border border-white/20
                  backdrop-blur-xl
                  bg-white/[0.03]
                  flex items-center justify-center
                "
              >
                <div className="absolute inset-3 rounded-full border border-white/10" />
  
              </div>
            </div>
  
            {/* CENTER DOT */}
          
          </div>
        </div>
      </section>
    );
  }