import { CTA, Why } from "../components/sections";
import { Grad, Heading, Page, PageHeader, Reveal, Sec, glass } from "../components/ui";

const values = [["Clarity", "We simplify complexity and communicate openly."], ["Quality", "We build with care, precision, and purpose."], ["Ownership", "We believe the best results come from lasting relationships."], ["Growth", "Our success is measured by the success of our clients."]];
const team = ["Founder & CEO", "Lead Engineer", "Design Lead", "Project Manager"];
const miles = [["Year 1", "Sample milestone: company founded"], ["Year 2", "Sample milestone: first products shipped"], ["Year 3", "Sample milestone: team expanded"], ["Today", "Sample milestone: serving clients worldwide"]];

export default function About() {
  return (
    <Page path="/about">
      <PageHeader eyebrow="About Techfewix" sub="Techfewix is a product-minded IT consultancy helping businesses transform ideas into reliable, scalable digital solutions. We bring together technology, creativity, and strategic thinking to build software that solves real problems and creates lasting value.">
        Turning <Grad>complex</Grad> ideas into simple, powerful software.
      </PageHeader>
      <Sec className="pt-8!">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Heading eyebrow="Our story">Built on <Grad>craft</Grad>. Driven by <Grad>trust</Grad>.</Heading>
            <Reveal delay={0.15}><p className="mt-4 max-w-[58ch] text-mute">Techfewix makes businesses smarter, and more effective through technology. As a IT consulting and software development company, we help businesses transform complex challenges and ambitious ideas into powerful, practical digital solutions.
              We work closely with businesses to understand their goals, identify opportunities, and deliver tailored technology solutions that drive real results. From strategic planning and UI/UX design to custom software development, web development, and ongoing technical support, we focus on building scalable, secure, and reliable digital products.</p>
            </Reveal>
          </div>
          <div className="grid gap-4">
            {[["Our Mission", "To deliver innovative, reliable technology solutions that create measurable business impact and help our clients grow with confidence."], ["Our Vision", "To become the most trusted technology partner for growing businesses by making powerful software accessible, practical, and valuable."]].map(([t, d]) => (
              <Reveal key={t}><div className={`p-7 ${glass}`}><h3 className="mb-2 font-display text-xl font-bold">{t}</h3><p className="text-[15px] text-mute">{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </Sec>
      <Sec>
        <Heading eyebrow="Our values">What we <Grad>stand for</Grad>.</Heading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d], k) => (
            <Reveal key={t} delay={k * 0.07}><div className={`h-full p-7 transition-colors hover:border-a2 ${glass}`}><h3 className="mb-2 font-display text-xl font-bold">{t}</h3><p className="text-[15px] text-mute">{d}</p></div></Reveal>
          ))}
        </div>
      </Sec>
      {/* <Sec>
        <Heading eyebrow="The team">People behind the <Grad>work</Grad>.</Heading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((r, k) => (
            <Reveal key={r} delay={k * 0.07}>
              <div className={`p-6 ${glass}`}>
                <img src={`/images/team/t${k + 1}.svg`} alt="" width={72} height={72} className="mb-4 rounded-2xl" loading="lazy" />
                <h3 className="font-display text-xl font-bold">Team Member</h3>
                <p className="text-[15px] text-mute">{r} · placeholder</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Heading eyebrow="Journey">Milestones.</Heading>
          <div className="grid gap-8 border-l-2 border-line pl-7">
            {miles.map(([y, t]) => (
              <Reveal key={y}>
                <div className="relative">
                  <span className="absolute -left-[37px] top-1.5 size-3.5 rounded-full bg-a2 shadow-[0_0_14px_var(--a2)]" />
                  <b className="font-display text-lg text-a2">{y}</b>
                  <p className="text-mute">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Sec> */}
      <Sec>
        <Heading eyebrow="Why Techfewix">The <Grad>difference</Grad>.</Heading>
        <div className="mt-6"><Why /></div>
      </Sec>
      <CTA />
    </Page>
  );
}
