"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Dribbble,
  Linkedin,
  Instagram,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const socials = [
  {
    name: "Dribbble",
    icon: Dribbble,
    color: "from-pink-500 to-rose-400",
    href: "#",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    color: "from-sky-500 to-blue-600",
    href: "#",
  },
  {
    name: "Instagram",
    icon: Instagram,
    color: "from-yellow-400 via-pink-500 to-purple-600",
    href: "#",
  },
  {
    name: "Behance",
    icon: BadgeCheck,
    color: "from-blue-400 to-indigo-500",
    href: "#",
  },
];

export default function SocialShowcase() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070d] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_25%)]" />

      {/* Floating Dot */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
        className="absolute right-10 top-1/2 h-4 w-4 rounded-full bg-cyan-100 shadow-[0_0_30px_rgba(200,255,255,0.8)]"
      />

      {/* MAIN LIST */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col px-8">
        {socials.map((item, index) => {
          const Icon = item.icon;
          const isActive = active === index;
          const isBlurred = active !== null && active !== index;

          return (
            <motion.a
              key={item.name}
              href={item.href}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              animate={{
                scale: isActive ? 1.08 : isBlurred ? 0.96 : 1,
                filter: isBlurred ? "blur(4px)" : "blur(0px)",
                opacity: isBlurred ? 0.4 : 1,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group relative flex items-center justify-between border-b border-white/30 py-12"
            >
              {/* LEFT TEXT */}
              <motion.h2
                animate={{
                  x: isActive ? 12 : 0,
                }}
                className="text-6xl font-light tracking-tight text-[#edf4f6]"
              >
                {item.name}
              </motion.h2>

              {/* RIGHT SIDE */}
              <div className="flex items-center gap-10">
                {/* ICON */}
                <motion.div
                  animate={{
                    rotate: isActive ? 360 : 0,
                    scale: isActive ? 1.2 : 1,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: "easeInOut",
                  }}
                  className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${item.color} shadow-2xl`}
                >
                  <Icon className="h-10 w-10 text-white" />
                </motion.div>

                {/* ARROW */}
                <motion.div
                  animate={{
                    x: isActive ? 10 : 0,
                  }}
                >
                  <ArrowRight className="h-7 w-7 text-white/80" />
                </motion.div>
              </div>

              {/* HOVER GLOW */}
              <motion.div
                animate={{
                  opacity: isActive ? 1 : 0,
                }}
                className="absolute inset-0 -z-10 rounded-3xl bg-white/[0.04] blur-2xl"
              />
            </motion.a>
          );
        })}
      </div>

      {/* ROTATING BADGE */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 16,
          ease: "linear",
        }}
        className="absolute bottom-12 right-10 flex h-44 w-44 items-center justify-center rounded-full border border-white/60"
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
          <div className="text-center">
            <div className="mb-2 text-4xl">🦁</div>
            <div className="text-xs tracking-[0.35em] text-gray-300">
              LET’S TALK
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}