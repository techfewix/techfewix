import { CTA, Faq } from "../components/sections";
import { Grad, Heading, Page, PageHeader, Reveal, Sec, glass } from "../components/ui";
import { services } from "../data";
import { serviceIcons } from "../icons";


const models = [
  {
    t: "Fixed Project",
    d: "A clearly defined scope, timeline, and budget with predictable delivery.",
    li: ["Ideal for websites & MVPs", "Milestone-based payments"]
  },
  {
    t: "Dedicated Team",
    d: "A skilled development team working as an extension of your business.",
    li: ["Ideal for growing products", "Flexible monthly engagement"],
    hl: true
  },
  {
    t: "Support Retainer",
    d: "Continuous maintenance and technical support to keep your systems running smoothly.",
    li: ["Proactive monitoring & updates", "Priority technical support"]
  },
];

export default function Services() {
  return (
    <Page path="/services">
      <PageHeader eyebrow="Services" sub="Eight focused services, one accountable team.">
        Everything you need to <Grad>build, launch &amp; scale</Grad>.
      </PageHeader>
      <Sec className="pt-8!">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          return (
            <Reveal key={s.title}>
              <div className="grid gap-3 border-b border-line py-8 transition-[padding] duration-300 hover:pl-3.5 md:grid-cols-[70px_1fr_1fr] md:gap-6">
                <span className="flex items-center gap-2 font-display font-bold text-a2"><Icon size={22} /><span className="md:hidden">0{i + 1}</span></span>
                <div><h3 className="mb-1.5 font-display text-2xl font-bold">{s.title}</h3><p className="text-mute">{s.desc}</p></div>
                <div className="flex flex-wrap content-start gap-2">
                  {s.tags.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-a2">{t}</span>)}
                </div>
              </div>
            </Reveal>
          );
        })}
      </Sec>
      <Sec>
        <Heading eyebrow="Engagement models">Work with us <Grad>your way</Grad>.</Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {models.map((m, k) => (
            <Reveal key={m.t} delay={k * 0.08}>
              <div className={`h-full p-7 ${glass} ${m.hl ? "border-a3 shadow-[0_0_50px_-20px_var(--a3)]" : ""}`}>
                <h3 className="mb-2 font-display text-xl font-bold">{m.t}</h3>
                <p className="mb-3 text-[15px] text-mute">{m.d}</p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-mute">{m.li.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec>
        <Heading eyebrow="FAQ">Common <Grad>questions</Grad>.</Heading>
        <Faq />
      </Sec>
      <CTA />
    </Page>
  );
}
