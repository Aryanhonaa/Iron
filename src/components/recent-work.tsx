import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function RecentWork() {
  return (
    <section className=" md:py-2 overflow-hidden border-y border-white/10  mt-30">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">

        {/* HEADINGS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.4 }}
          variants={container}
          className="mb-20 md:mb-28"
        >
          <motion.h1
            variants={fadeUp}
            className="text-[20vw] md:text-[8vw] lg:text-[15vw] font-bold leading-[0.85] tracking-[-0.03em] text-white"
          >
            RECENT
          </motion.h1>

          <motion.h1
            variants={fadeUp}
            className="text-[13vw] md:text-[8vw] lg:text-[15vw] font-bold leading-[0.85] tracking-[-0.03em] text-white/80 -mt-2 md:-mt-4"
          >
            WORK
          </motion.h1>
        </motion.div>

        {/* LOWER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.4 }}
            className="max-w-xl"
          >
            <h2 className="text-xl md:text-2xl lg:text-4xl font-medium leading-relaxed tracking-tight text-white/90">
              In the creative wilderness <br />
              clients find our work truly <br />
              beloved.
            </h2>
          </motion.div>

          {/* BUTTON */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group"
          >
            <div className="border border-white/20 hover:border-white/50 rounded-full px-6 py-3 md:px-8 md:py-4 transition-all duration-500 cursor-pointer backdrop-blur-sm bg-white/0 hover:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="text-sm md:text-base font-medium tracking-wide uppercase">
                  Explore Work
                </span>

                <motion.svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  whileHover={{ x: 4, y: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </motion.svg>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}