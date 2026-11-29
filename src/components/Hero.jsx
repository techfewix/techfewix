import { motion, useScroll, useTransform } from "motion/react";
import { LinkBtn } from "./ui";
import { LuArrowRight } from "react-icons/lu";

const words = "Transforming Ideas Into Powerful Digital Experiences.".split(" ");
const float = (d = 0) => ({ animate: { y: [0, -14, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: d } });

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 90]);

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      <div className="pointer-events-none absolute -left-32 -top-20 size-[440px] rounded-full bg-a1 opacity-30 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 size-[400px] rounded-full bg-a3 opacity-30 blur-[110px]" />
      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.h1
            className="font-display text-[clamp(2.4rem,7.2vw,5.2rem)] font-bold leading-[1.05] tracking-tight"
            initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          >
            {words.map((w) => (
              <motion.span
                key={w}
                className={`mr-[.25em] inline-block ${w === "Powerful" || w === "Digital" ? "text-grad" : ""}`}
                variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } } }}
              >
                {w}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mb-8 mt-6 max-w-[52ch] text-md text-mute">
            We build high-performance websites, mobile applications, and custom software solutions that help businesses grow, innovate, and stay ahead.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="flex flex-wrap gap-3.5">
            <LinkBtn to="/contact" primary>Start Your Project <LuArrowRight size={16} /></LinkBtn>
            <LinkBtn to="/services">Explore Our Services</LinkBtn>
          </motion.div>
        </div>

        <motion.div style={{ y }} className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
          <motion.img src="/images/hero-rings.svg" alt="" width={600} height={600} className="absolute inset-0 size-full" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} />
          <motion.img src="/images/hero-orb.svg" alt="" width={600} height={600} fetchPriority="high" className="absolute inset-[6%] size-[88%]" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }} />
          <motion.div {...float()} className="absolute -left-[2%] bottom-[6%] w-[68%] rounded-2xl border border-line bg-base/70 p-4 font-mono text-xs leading-relaxed backdrop-blur-md">
            <div className="mb-2 flex gap-1.5"><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /></div>
            <span className="text-a2">const</span> app = <span className="text-a3">build</span>({"{"}<br />&nbsp;&nbsp;speed: <span className="text-a2">"instant"</span>,<br />&nbsp;&nbsp;scale: <span className="text-a2">"limitless"</span>,<br />{"}"});
          </motion.div>
          <motion.div {...float(2)} className="absolute right-0 top-[14%] rounded-2xl border border-line bg-base/70 px-4 py-3 text-[13px] backdrop-blur-md">
            <strong className="block font-display text-2xl text-a2">99+</strong>Perf. score goal
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
