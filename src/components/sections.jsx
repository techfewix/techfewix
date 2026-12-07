import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { LuArrowLeft, LuArrowRight, LuCheck, LuClock, LuPlus } from "react-icons/lu";
import { faqs, services, spans, steps, tech, why, reviews } from "../data";
import { serviceIcons, techIcons } from "../icons";
import { Link } from "react-router";
import { Reveal, glass, wrap } from "./ui";

export function ServiceBento() {
  return (
    <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.icon];
        return (
          <Reveal key={s.title} delay={(i % 3) * 0.08} className={`h-full ${spans[s.span]} ${i === 7 ? "md:col-span-2" : ""}`}>
            <motion.article
  whileHover={{ y: -6 }}
  className={`group relative flex h-full min-h-[220px] flex-col items-start p-6 transition-colors hover:border-a2 ${glass}`}
>
  <div className="pointer-events-none absolute -right-14 -top-24 size-64 rounded-full bg-a1 opacity-20 blur-2xl transition duration-500 group-hover:scale-125 group-hover:opacity-50" />

  <div className="relative mb-8 flex size-12 shrink-0 items-center justify-center">
    <Icon className="text-a2" size={28} />
  </div>

  <div className="relative mt-auto">
    <h3 className="mb-2 font-display text-[1.35rem] font-bold">
      {s.title}
    </h3>
    <p className="max-w-[42ch] text-[15px] leading-relaxed text-mute">
      {s.desc}
    </p>
  </div>
</motion.article>
          </Reveal>
        );
      })}
    </div>
  );
}

function Counter({ n, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, n, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, n]);
  return <b ref={ref} className="block font-display text-[clamp(1.9rem,4vw,3rem)]">{v}{suffix}</b>;
}

export function Stats() {
  const items = [{ n: 8, l: "Core services" }, { n: 15, l: "Technologies" }, { n: 6, l: "Process stages" }, { n: 24, s: "/7", l: "Our Support" }];
  return (
    <div className={wrap}>
      <div className="grid grid-cols-2 gap-6 border-y border-line py-10 md:grid-cols-4">
        {items.map((i) => (
          <div key={i.l}><Counter n={i.n} suffix={i.s} /><span className="text-sm text-mute">{i.l}</span></div>
        ))}
      </div>
    </div>
  );
}

export function Why() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
      {why.map(([t, d], i) => (
        <Reveal key={t}>
          <motion.div
            whileHover={{ x: 6 }}
            className="flex gap-5 border-b border-line py-5"
          >
            <b className="min-w-7 font-display text-a2">
              0{i + 1}
            </b>

            <span>
              <h3 className="mb-1 font-display text-xl font-bold">{t}</h3>
              <p className="text-[15px] text-mute">{d}</p>
            </span>
          </motion.div>
        </Reveal>
      ))}
    </div>
  );
}

function TechIcon({ file }) {
  const [Icon, color] = techIcons[file];
  return <span className="grid size-8 place-items-center rounded-full bg-base/60"><Icon size={18} color={color} aria-hidden="true" /></span>;
}

export function TechStack() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {tech.map(([name, file], i) => (
        <motion.div key={name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }}>
          <motion.span
            animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
            className="flex items-center gap-3 rounded-full border border-line bg-card py-2 pl-2 pr-5 font-medium transition-shadow hover:shadow-[0_0_30px_-6px_var(--a2)]"
          >
            <TechIcon file={file} />
            {name}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

export function Process() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const n = steps.length;

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(t);
  }, [auto, reduce, n]);

  const go = (k) => { setAuto(false); setI(((k % n) + n) % n); };
  const onKey = (e) => {
    const m = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const d = m[e.key];
    if (!d) return;
    e.preventDefault();
    const next = (((i + d) % n) + n) % n;
    go(next);
    requestAnimationFrame(() => document.getElementById(`tab${next}`)?.focus());
  };
  const s = steps[i];

  return (
    <Reveal className="mt-11 grid gap-5 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:content-start lg:overflow-visible">
        {steps.map((st, k) => (
          <button
            key={st.title} id={`tab${k}`} role="tab" aria-selected={k === i} aria-controls="process-panel" tabIndex={k === i ? 0 : -1} onClick={() => go(k)}
            className={`relative flex shrink-0 items-center gap-3.5 whitespace-nowrap rounded-2xl border px-4 py-3.5 text-left text-[15px] font-medium transition-colors ${k === i ? "border-transparent text-ink" : k < i ? "border-line text-ink" : "border-line text-mute hover:text-ink"}`}
          >
            {k === i && <motion.span layoutId="tab-hl" className="absolute inset-0 rounded-2xl border border-a2 bg-card shadow-[0_0_30px_-12px_var(--a2)]" />}
            <span className={`relative grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${k === i ? "bg-gradient-to-br from-a1 to-a3 text-white" : k < i ? "border border-a2 text-a2" : "border border-line"}`}>
              {k < i ? <LuCheck size={15} /> : k + 1}
            </span>
            <span className="relative">{st.title}</span>
          </button>
        ))}
      </div>

      <div id="process-panel" role="tabpanel" aria-labelledby={`tab${i}`} className={`relative flex min-h-[360px] flex-col overflow-hidden p-6 md:p-9 ${glass} rounded-[28px]`}>
        <span className="text-grad pointer-events-none absolute -top-1.5 right-5 font-display text-[clamp(5rem,12vw,9rem)] font-bold leading-none opacity-15">0{i + 1}</span>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="relative">
            <h3 className="mb-2.5 font-display text-[clamp(1.5rem,3vw,2.2rem)] font-bold">{s.title}</h3>
            <p className="mb-5 max-w-[52ch] text-mute">{s.desc}</p>
            <ul className="mb-5 grid gap-2">
              {s.items.map((it) => <li key={it} className="flex items-center gap-2.5"><LuCheck size={16} className="text-a2" />{it}</li>)}
            </ul>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-a2"><LuClock size={13} />{s.time}</span>
          </motion.div>
        </AnimatePresence>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 text-sm text-mute">
          <span>Stage {i + 1} of {n}</span>
          <div className="flex gap-2">
            <button onClick={() => go(i - 1)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-ink"><LuArrowLeft size={15} />Prev</button>
            <button onClick={() => go(i + 1)} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-a1 to-a3 px-4 py-2 text-white">Next<LuArrowRight size={15} /></button>
          </div>
        </div>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-line">
          <motion.div className="h-full bg-gradient-to-r from-a1 to-a3" animate={{ width: `${((i + 1) / n) * 100}%` }} transition={{ duration: 0.6 }} />
        </div>
      </div>
    </Reveal>
  );
}

export function Faq({ items = faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-8 max-w-[800px]">
      {items.map(([q, a], k) => (
        <div key={q} className="border-b border-line py-4">
          <button onClick={() => setOpen(open === k ? null : k)} aria-expanded={open === k} className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-medium">
            {q}
            <motion.span animate={{ rotate: open === k ? 45 : 0 }} className="text-a2"><LuPlus size={20} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === k && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-w-[62ch] overflow-hidden text-mute">
                <span className="block pt-2.5">{a}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {reviews.map((item, k) => (
        <Reveal key={k} delay={k * 0.08}>
          <figure className={`h-full p-8 ${glass}`}>
            <span className="mb-3.5 inline-block rounded-full bg-a3 px-2.5 py-1 text-[11px] uppercase tracking-widest text-white">{item.type}</span>
            <blockquote className="mb-4 text-[0.9rem] indent-2 text-justify">{item.review}</blockquote>
            <figcaption className="text-sm text-mute">{item.company}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export function CTA() {
  return (
    <Reveal className="mx-5 mb-10">
      <div className="mx-auto max-w-[95%] rounded-[36px] bg-[#0a1030] px-5 py-20 text-center text-white" style={{ backgroundImage: "radial-gradient(60% 80% at 20% 0,#3b82f6,transparent 60%),radial-gradient(60% 80% at 90% 100%,#8b5cf6,transparent 60%)" }}>
        <h2 className="mx-auto max-w-[18ch] font-display text-[clamp(1.9rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-tight">Ready to Build Something Extraordinary?</h2>
        <p className="mb-7 mt-4 opacity-85">Let’s turn your vision into a powerful digital solution.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-[#0a1030] transition-transform hover:-translate-y-0.5">Start Your Project <LuArrowRight size={16} /></Link>
      </div>
    </Reveal>
  );
}
