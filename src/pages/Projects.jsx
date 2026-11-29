// import { useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { Link } from "react-router";
// import { LuArrowUpRight } from "react-icons/lu";
// import { CTA, TechStack } from "../components/sections";
// import { Grad, Heading, Page, PageHeader, Reveal, Sec, glass } from "../components/ui";
// import { projects } from "../data";

// const cats = ["All", "Web", "Mobile", "Software", "E-commerce"];

// export default function Projects() {
//   const [cat, setCat] = useState("All");
//   const list = projects.filter((p) => cat === "All" || p.cat === cat);

//   return (
//     <Page path="/projects">
//       <PageHeader eyebrow="Projects" sub="Placeholder concept projects that show how our portfolio will look.">
//         Work we’re <Grad>proud to build</Grad>.
//       </PageHeader>
//       <Sec className="pt-8!">
//         <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
//           {cats.map((c) => (
//             <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
//               className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${cat === c ? "border-transparent bg-gradient-to-r from-a1 to-a3 text-white" : "border-line text-mute hover:text-ink"}`}>
//               {c}
//             </button>
//           ))}
//         </div>
//         <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           <AnimatePresence mode="popLayout">
//             {list.map((p) => (
//               <motion.article key={p.title} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} whileHover={{ y: -8 }} className={`group overflow-hidden ${glass}`}>
//                 <div className="overflow-hidden">
//                   <img src={`/images/projects/${p.img}.svg`} alt={`${p.title} preview`} width={800} height={520} loading="lazy" className="aspect-[800/520] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
//                 </div>
//                 <div className="p-5">
//                   <div className="mb-3 flex gap-2">
//                     {[p.cat, "Concept"].map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-a2">{t}</span>)}
//                   </div>
//                   <h3 className="font-display text-xl font-bold">{p.title}</h3>
//                   <p className="mb-3.5 mt-2 text-sm text-mute">{p.stack}</p>
//                   <Link to="/contact" className="inline-flex items-center gap-1 font-medium text-a2">Discuss a similar project <LuArrowUpRight size={16} /></Link>
//                 </div>
//               </motion.article>
//             ))}
//           </AnimatePresence>
//         </motion.div>
//         <p className="mt-5 text-[13px] text-mute">Demo content — not real client work.</p>

//         <Reveal>
//           <div className={`mt-12 grid gap-8 p-6 md:grid-cols-2 md:p-9 ${glass} rounded-[30px]`}>
//             <div>
//               <span className="mb-3.5 inline-block rounded-full bg-a3 px-2.5 py-1 text-[11px] uppercase tracking-widest text-white">Demo case study</span>
//               <h3 className="mb-3 font-display text-3xl font-bold">Fintech Dashboard</h3>
//               <p className="text-mute">A sample write-up layout for a real-time analytics dashboard.</p>
//             </div>
//             <div className="space-y-3 text-mute">
//               {[["Challenge", "the client’s problem."], ["Solution", "our approach and stack."], ["Result", "measured outcomes."]].map(([a, b]) => (
//                 <p key={a}><b className="text-a2">{a}:</b> Placeholder text describing {b}</p>
//               ))}
//             </div>
//           </div>
//         </Reveal>
//       </Sec>
//       <Sec>
//         <Heading eyebrow="Stack">Technologies we <Grad>use</Grad>.</Heading>
//         <TechStack />
//       </Sec>
//       <CTA />
//     </Page>
//   );
// }
