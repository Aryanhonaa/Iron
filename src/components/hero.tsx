"use client";

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform,useInView,useSpring} from "framer-motion";
import Loader from '../components/ui/Loader';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/hooks/use-lenis";
import Cursor from "@/components/ui/cursor";
import BigCircle from "../components/ui/bigCursor";
import vid from '../assets/8523640-hd_1920_1080_25fps.mp4';
import { Magnetic } from "@/components/ui/magnetic";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import {AdvancedSplitReveal} from "@/components/ui/splitReveal"; // Adjust import path as needed


export default function Hero() {
    const ref = useRef<HTMLDivElement>(null);
    const videoWrapRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
      gsap.registerPlugin(ScrollTrigger);
  
      const ctx = gsap.context(() => {
        const video = videoWrapRef.current;
        const inner = videoRef.current;
        const text = textRef.current;
        if (!video || !inner || !text) return;
  
        // Initial state: small video in center
        gsap.set(video, {
          position: "absolute",
          left: "50%",
          top: "85%",
          xPercent: -50,
          yPercent: -50,
          width: "250px",
          height: "150px",
          borderRadius: "20px",
          zIndex: 30,
        });
  
        // Main timeline pinned to hero
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=1200",
            scrub: 1.2,
            pin: true,
            pinSpacing: true,
          },
        });
  
        // Expand video to fullscreen
        tl.to(video, {
          width: "100vw",
          height: "100vh",
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          borderRadius: 0,
          duration: 1,
          ease: "power3.inOut",
        });
        // Zoom inner video slightly
        tl.to(inner, {
          scale: 1.2,
          duration: 1,
          ease: "none",
        }, 0);
  
        // Fade out hero text
        tl.to(text, {
          opacity: 0,
          y: -80,
          duration: 0.8,
          ease: "none",
        }, 0);
      }, ref);
  
      return () => ctx.revert();
    }, []);
  
    return (
      <section ref={ref} className="relative min-h-screen bg-black text-white overflow-hidden">
        {/* Hero Text */}
        <div
          ref={textRef}
          className="
            hero-title
            relative
            z-30
            h-full
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-6
          "
        >
          {/* TITLE */}
          <motion.h1
            className="
              uppercase
              font-black
              tracking-[-0.07em]
              leading-[0.85]
              text-[15vw]
              md:text-[9vw]
              max-w-[1400px]
            "
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: false, amount: 0.4 }}

          >
            ROAR IN THE
            <br />
            DIGITAL WILDERNESS.
          </motion.h1>
  
          {/* CENTER DOT */}
      
  
  
          {/* Buttons */}
          <motion.div className="mt-12 flex gap-5 justify-between  w-full"
         
          >
            <a className="border border-white/30 hover:border-white/70 rounded-full px-15 py-5 text-sm transition-all duration-300 cursor-pointer">
              Explore work
            </a>
            <a className="border border-white/30 hover:border-white/70 rounded-full px-15 py-5 text-m transition-all duration-300 cursor-pointer">
              Get in touch
            </a>
          </motion.div>
        </div>
  
        {/* Video Container */}
        <div
    ref={videoWrapRef}
    className="absolute  left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-2xl will-change-transform bg-white"
  >
    <video
      ref={videoRef}
      src={vid}
      autoPlay
      muted
      loop
      className="w-full h-full object-cover"
    />
  </div>
  
        {/* Scroll Hint */}
        <div className="absolute bottom-6 right-6 text-[10px] text-white/30 uppercase tracking-[0.3em] z-20">
          Scroll ↓
        </div>
  
      </section>
    );
  }
  