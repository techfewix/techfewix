import { LuArrowRight } from "react-icons/lu";
import Hero from "../components/Hero";
import { CTA, Process, ServiceBento, Stats, TechStack, Testimonials, Why } from "../components/sections";
import { Grad, Heading, LinkBtn, Page, Sec } from "../components/ui";

export default function Home() {
  return (
    <Page path="/">
      <Hero />
      <Stats />
      <Sec>
        <Heading eyebrow="What we do">Digital Solutions Built for <Grad>Business Growth.</Grad></Heading>
        <ServiceBento />
        <div className="mt-7"><LinkBtn to="/services">All services <LuArrowRight size={16} /></LinkBtn></div>
      </Sec>
      <Sec>
        <div className="grid gap-10 lg:grid-cols-1 lg:gap-16">
          <Heading eyebrow="Why choose us" sub="We combine business understanding, modern engineering, and transparent collaboration to deliver digital solutions that create lasting value.">A Technology Partner <Grad>Invested in Your Success.</Grad> </Heading>
          <Why />
        </div>
      </Sec>
      <Sec>
        <Heading eyebrow="Technology stack">A modern toolkit, <Grad>battle-tested</Grad>.</Heading>
        <TechStack />
      </Sec>
      <Sec>
        <Heading eyebrow="Our process" sub="Select a stage to explore what happens, what you receive, and how long it takes.">From idea to <Grad>launch</Grad>.</Heading>
        <Process />
      </Sec>
      <Sec>
        <Heading eyebrow="Testimonials">Words from <Grad>clients</Grad>.</Heading>
        <Testimonials />
      </Sec>
      <CTA />
    </Page>
  );
}
