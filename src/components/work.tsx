"use client"

import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";

import { motion, useScroll, useTransform,useInView,useSpring} from "framer-motion";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/hooks/use-lenis";
const projects = [
    {
      name: "Project Aurora",
      description: "Brand Identity",
      year: "2024",
      img: work1 ,
    },
    {
      name: "Nova Digital",
      description: "Web Experience",
      year: "2023",
      img: work2,
    },
    {
      name: "Project Aurora",
      description: "Brand Identity",
      year: "2024",
      img: work3,
    },
    // Add more projects...
  ];




function ProjectCard({ project, index }: { project: any; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
  
    const { scrollYProgress } = useScroll({
      target: cardRef,
      offset: ["start end", "end start"],
    });
  
    // Smooth scroll (IMPORTANT for premium feel)
    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 80,
      damping: 25,
      mass: 0.3,
    });
  
    const isEven = index % 2 === 0;
  
    // ===== IMAGE MOTIONS (Trionn-style minimal chaos) =====
    const x = useTransform(
      smoothProgress,
      [0, 1],
      isEven ? ["-20vw", "20vw"] : ["20vw", "-20vw"]
    );
  
    const y = useTransform(smoothProgress, [0, 1], ["60px", "-60px"]);
  
    const rotate = useTransform(
      smoothProgress,
      [0, 1],
      isEven ? [-8, 8] : [8, -8]
    );
  
    const scale = useTransform(
      smoothProgress,
      [0, 0.5, 1],
      [0.9, 1, 0.9]
    );
  
    const opacity = useTransform(
      smoothProgress,
      [0, 0.2, 0.8, 1],
      [0, 1, 1, 0]
    );
  
    // subtle blur depth (luxury feel)
    const blur = useTransform(
      smoothProgress,
      [0, 0.5, 1],
      ["6px", "0px", "6px"]
    );
  
    return (
      <div
        ref={cardRef}
        className="relative min-h-[50vh] flex items-center overflow-hidden "
      >
        <div className="max-w-[1400px] mx-auto px-6 w-full">
          <div
            className={`grid md:grid-cols-2  items-center w-full `}
          >
            {/* IMAGE SECTION */}
            <div className={`${!isEven ? "md:order-2" : ""}`}>
              <motion.a
                href="#"
                className="group block relative overflow-hidden rounded-2xl aspect-[4/3] bg-gradient-to-br from-white/5 to-white/0"
                style={{ opacity }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    x,
                    y,
                    rotate,
                    scale,
                    filter: blur,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 60,
                    damping: 25,
                    mass: 0.5,
                  }}
                >
                  <img
                    src={project.img}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
  
                {/* overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
  
                {/* hover content */}
                <motion.div
                  className="absolute bottom-8 left-8 right-8 "
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-wider text-white/60">
                        View Case Study
                      </p>
                      <p className="text-2xl font-medium mt-1">
                        {project.name}
                      </p>
                    </div>
  
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      →
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            </div>
  
            {/* TEXT SECTION */}
            <div className={`${!isEven ? "md:order-1" : ""}  m-10`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2,
                }}
                className="space-y-8"
              >
                {/* TITLE */}
                <h2 className="font-grotesk font-medium text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter">
                  {project.name}
                </h2>
  
                {/* DESCRIPTION */}
                <p className="text-xl md:text-2xl text-white/60 leading-relaxed max-w-md">
                  {project.description}
                </p>
  
                {/* BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/30 overflow-hidden"
                >
                  <span className="relative z-10 text-sm uppercase tracking-[0.2em]">
                    Explore Project
                  </span>
  
                  <span className="relative z-10 w-6 h-6 rounded-full bg-white flex items-center justify-center text-black">
                    →
                  </span>
  
                  {/* hover fill */}
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  
  
  export function Work() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  
    return (
      <section
        id="work"
        ref={sectionRef}
        className="relative py-40 "
      >
        <div className="max-w-[1800px] mx-auto px-6 lg:px-16">
          
          {/* HEADER */}
          {/* <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-32 md:mb-40"
          >
            <h2 className="text-[12vw] md:text-[7vw] font-bold tracking-tighter leading-[0.85] text-white">
              SELECTED
            </h2>
            <h2 className="text-[12vw] md:text-[7vw] font-bold tracking-tighter leading-[0.85] text-white/60 -mt-2 md:-mt-6">
              WORK
            </h2>
  
            <div className="mt-10 h-px w-full bg-white/10" />
          </motion.div>
   */}
          {/* PROJECTS */}
          <div className="space-y-30 md:space-y-34 ">
            {projects.map((p, i) => (
              <ProjectCard key={i} project={p} index={i} />
            ))}
          </div>
  
        </div>
      </section>
    );
  }