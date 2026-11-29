import { Link } from "react-router";
import { motion } from "motion/react";
import { useSeo } from "../useSeo";

export const wrap = "mx-auto w-full max-w-[1200px] px-5";
export const glass = "rounded-3xl border border-line bg-card backdrop-blur-sm";
const eyebrow = "mb-3.5 font-display text-[13px] font-medium uppercase tracking-[.14em] text-a2";

export const Grad = ({ children }) => <span className="text-grad">{children}</span>;

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Sec({ children, className = "" }) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className={wrap}>{children}</div>
    </section>
  );
}

export function Heading({ eyebrow: e, children, sub }) {
  return (
    <div>
      <Reveal><p className={eyebrow}>{e}</p></Reveal>
      <Reveal delay={0.05}>
        <h2 className="max-w-[18ch] font-display text-[clamp(1.9rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-tight">{children}</h2>
      </Reveal>
      {sub && <Reveal delay={0.1}><p className="mt-4 max-w-[58ch] text-mute">{sub}</p></Reveal>}
    </div>
  );
}

export function PageHeader({ eyebrow: e, children, sub }) {
  return (
    <section className="relative overflow-hidden pb-6 pt-36">
      <div className="pointer-events-none absolute -left-32 top-0 size-96 rounded-full bg-a1 opacity-25 blur-[110px]" />
      <div className={`${wrap} relative`}>
        <Reveal><p className={eyebrow}>{e}</p></Reveal>
        <Reveal delay={0.05}>
          <h1 className="max-w-[18ch] font-display text-[clamp(2.3rem,6.5vw,4.8rem)] font-bold leading-[1.05] tracking-tight">{children}</h1>
        </Reveal>
        <Reveal delay={0.1}><p className="mt-4 max-w-[58ch] text-mute">{sub}</p></Reveal>
      </div>
    </section>
  );
}

/** Page wrapper: fade-in + per-route SEO (title, meta, canonical, JSON-LD). */
export function Page({ children, path }) {
  useSeo(path);
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>{children}</motion.div>;
}

export function LinkBtn({ to, primary, children }) {
  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-shadow";
  const style = primary
    ? "bg-gradient-to-r from-a1 to-a3 text-white shadow-lg shadow-a1/40 hover:shadow-a3/50"
    : "border border-line bg-card text-ink";
  return (
    <motion.span whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-block">
      <Link to={to} className={`${base} ${style}`}>{children}</Link>
    </motion.span>
  );
}
