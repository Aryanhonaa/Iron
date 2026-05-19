import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import audioFile from "../assets/solarflex-soft-background-music-515502.mp3";

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 📜 Scroll hide/show navbar
  useEffect(() => {
    let last = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const el = ref.current;
      if (!el) return;

      if (y > last && y > 120) {
        el.style.transform = "translateY(-110%)";
      } else {
        el.style.transform = "translateY(0)";
      }

      el.style.backgroundColor =
        y > 40 ? "rgba(5,5,5,0.55)" : "transparent";

      el.style.backdropFilter = y > 40 ? "blur(14px)" : "none";

      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 🔊 Fade audio helper
  const fadeAudio = (audio: HTMLAudioElement, targetVolume: number, callback?: () => void) => {
    const step = targetVolume > audio.volume ? 0.05 : -0.05;

    const fade = setInterval(() => {
      const newVolume = audio.volume + step;

      if (
        (step > 0 && newVolume >= targetVolume) ||
        (step < 0 && newVolume <= targetVolume)
      ) {
        audio.volume = targetVolume;
        clearInterval(fade);
        callback?.();
      } else {
        audio.volume = newVolume;
      }
    }, 40);
  };

  // 🎵 Toggle audio
  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeAudio(audio, 0, () => {
        audio.pause();
      });
      setIsPlaying(false);
    } else {
      audio.volume = 0;
      audio.play();
      fadeAudio(audio, 1);
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* 🔊 Background Audio */}
      <audio ref={audioRef} loop preload="auto">
        <source src={audioFile} type="audio/mpeg" />
      </audio>

      {/* 🧭 NAVBAR */}
      <header
        ref={ref}
        className="fixed top-0 left-0 right-0 z-50 transition-[transform,background-color] duration-500"
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between relative">

          {/* 🔹 Logo */}
          <a
            href="/"
            className="font-grotesk font-bold tracking-tight text-lg"
          >
            TRIONN<span className="text-white/40">©</span>
          </a>

          {/* 🔊 CENTER AUDIO BUTTON */}
          <button
            onClick={toggleAudio}
            className={`
              absolute left-1/2 -translate-x-1/2
              border border-white/20 rounded-full px-6 py-2 text-sm
              transition-all duration-300
              hover:bg-white/10 hover:scale-105
              hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]
              active:scale-95
              ${isPlaying ? "bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.25)]" : ""}
            `}
          >
            <span className="flex items-center gap-2">
              {isPlaying ? "Pause Sound" : "Play Sound"}
              <span>{isPlaying ? "🔊" : "🔈"}</span>

              {/* 🎵 Animated bars when playing */}
              {isPlaying && (
                <span className="flex gap-[2px] ml-1">
                  <span className="w-[2px] h-3 bg-white animate-bounce"></span>
                  <span className="w-[2px] h-4 bg-white animate-bounce [animation-delay:0.1s]"></span>
                  <span className="w-[2px] h-2 bg-white animate-bounce [animation-delay:0.2s]"></span>
                </span>
              )}
            </span>
          </button>

          {/* 🔹 Menu */}
          <Magnetic className="hidden md:block">
            <span className="border border-white/20 rounded-full px-6 py-2 text-sm">
              Menu
            </span>
          </Magnetic>
        </div>
      </header>
    </>
  );
}