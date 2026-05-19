import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import vid from "../assets/8523640-hd_1920_1080_25fps.mp4";
gsap.registerPlugin(ScrollTrigger);

function VideoSection() {
    const ref = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
  
    useEffect(() => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          videoRef.current,
          {
            scale: 1,
          },
          {
            scale: 1.3,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              pin: true, // 🔥 this is the magic
            },
          }
        );
      }, ref);
  
      return () => ctx.revert();
    }, []);
  
    return (
      <section ref={ref} className="h-screen w-full relative overflow-hidden border border-white/20">
        
        <video
          ref={videoRef}
          src={vid}
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        />
  
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-black/10" />
  
      </section>
    );
  }

  export default VideoSection;