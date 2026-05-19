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
import Nav from '../components/nav'
import { Magnetic } from "@/components/ui/magnetic";
// Adjust import path as needed
import Hero from '../components/hero'
import RecentWork from "@/components/recent-work";
import DownMarquee from "@/components/downmarquee";
import Marquee from "@/components/marquee";
import WhoWeAre from "@/components/who-we-are";
import {Work} from "@/components/work";
import Projects from "@/components/projects";
import Footer from "@/components/footer";
import SocialShowcase from "@/components/contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "TRIONN — Digital Studio" },
      { name: "description", content: "TRIONN is an independent digital studio crafting cinematic brands, websites, and products for ambitious companies." },
    ],
  }),
});

// const projects = [
//   { name: "Loftloom", tag: "Brand / Web", year: "2025", img: work1 },
//   { name: "Soundkin", tag: "Product / UX", year: "2025", img: work2 },
//   { name: "Northscope", tag: "Identity / Site", year: "2024", img: work3 },
// ];

const services = [
  { t: "Brand Identity", d: "Logos, systems, guidelines crafted with intent." },
  { t: "Web Design", d: "Cinematic, performant sites that convert." },
  { t: "Product Design", d: "UX & UI for ambitious digital products." },
  { t: "Development", d: "Engineered with care — fast, accessible, scalable." },
];

// ---------- Split text reveal (GSAP + ScrollTrigger) ----------
function SplitReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>("[data-line] > span");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          delay,
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);
  return (
    <span ref={ref} className={className}>
      {text.split("\n").map((line, i) => (
        <span key={i} data-line className="reveal-line overflow-hidden block">
          <span className="inline-block">{line}</span>
        </span>
      ))}
    </span>
  );
}









// ---------- About ----------
function About() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-fade]",
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="studio" ref={ref} className="px-6 lg:px-12 py-32 md:py-48 border-t border-white/10">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <div data-fade className="text-xs uppercase tracking-[0.3em] text-white/50 font-grotesk flex items-center gap-3">
            <span className="h-px w-10 bg-white/30" />
            The Studio
          </div>
        </div>
        <div className="md:col-span-8">
          <h2 data-fade className="font-grotesk font-medium text-4xl md:text-6xl leading-[1.05] tracking-tight">
            A small, senior team obsessed with craft, motion, and detail —
            partnering with founders who want their work to <em className="font-display italic text-white/80">stand out.</em>
          </h2>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-white/10 pt-12">
            {[
              ["50+", "awards"],
              ["120+", "projects"],
              ["18", "clients / year"],
              ["12y", "in practice"],
            ].map(([n, l]) => (
              <div data-fade key={n}>
                <div className="font-grotesk text-5xl md:text-6xl tracking-tight">{n}</div>
                <div className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Services ----------
function Services() {
  return (
    <section id="services" className="px-6 lg:px-12 py-32 md:py-48 border-t border-white/10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-white/50 font-grotesk flex items-center gap-3">
            <span className="h-px w-10 bg-white/30" />
            Capabilities
          </div>
          <h2 className="font-grotesk font-medium text-4xl md:text-6xl tracking-tight max-w-2xl leading-[1.05]">
            What we do, end to end.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-md overflow-hidden">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#070707] p-10 md:p-14 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
              <div className="relative flex items-start justify-between gap-8">
                <div>
                  <div className="font-grotesk text-xs text-white/40 mb-6">0{i + 1}</div>
                  <h3 className="font-grotesk font-medium text-3xl md:text-4xl tracking-tight">{s.t}</h3>
                  <p className="mt-5 text-white/60 max-w-md leading-relaxed">{s.d}</p>
                </div>
                <span className="text-2xl text-white/30 group-hover:text-white group-hover:rotate-45 transition-all duration-500">↗</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}





// ---------- Main Index ----------
function Index() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const visited = localStorage.getItem('visited');
    if (!visited) localStorage.setItem('visited', 'true');
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen text-foreground grain relative">
      <Cursor />
      <BigCircle />
      <Nav />
      <main>
        <Hero />
        <RecentWork />
        <Work />
        <WhoWeAre />
        <Projects />
        <Marquee />
        <DownMarquee/>
        <SocialShowcase />
        {/* <About /> */}
        {/* <Services /> */}
        {/* <Contact /> */}
      </main>
      <Footer />
    </div>
  );
}

export default Index;