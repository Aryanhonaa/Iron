import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function WhoWeAre(){
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start end", "end start"],
    });
  
    const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  
    // Split text into lines for animation
    const text = "As an award-winning agency within the digital jungle, TRIONN® transcends aesthetics, crafting your vision into a legacy that endures.";
    const lines = text.split(", ");
    const secondLine = "We roar with creativity, staying updated with the latest tech to make your brand a formidable force in the digital wilderness and deliver exceptional website and app experiences.";
  
    return (
      <section 
        ref={sectionRef} 
        className="relative max-h-screen flex items-center justify-center px-1 lg:px-1 overflow-hidden mb-0 pt-0 bg-white"
      >
        {/* Animated background gradient */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black"
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
        
        <div className="relative z-10 max-w-[1800px] mx-auto w-full">
          <motion.div 
            className="space-y-8 md:space-y-12"
            style={{ y, opacity }}
          >
            {/* WHO WE ARE */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4"
              
            >
           
              <span className="font-grotesk text-[200px] uppercase  text-white font-bold">
                WHO 
                <br/>
                WE ARE
              </span>
              
            </motion.div>
  
            {/* Main heading with staggered lines */}
            <div className="space-y-4 md:space-y-6 w-[1000px]">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.3 + (i * 0.1),
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="overflow-hidden"
                >
                  <h2 className="font-grotesk font-medium text-3xl md:text-6xl lg:text-4xl leading-[1.2] tracking-tight">
                    {line}{i === 0 ? "," : ""}
                  </h2>
                </motion.div>
              ))}
            </div>
  
           
  
          </motion.div>
        </div>
      </section>
    );
  } 
  