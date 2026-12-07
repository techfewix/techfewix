import { useState } from "react";
import { LuClock, LuMail, LuMapPin, LuMessageCircle, LuPhone } from "react-icons/lu";
import { Faq } from "../components/sections";
import { Grad, Heading, Page, PageHeader, Reveal, Sec, glass } from "../components/ui";
import { services } from "../data";

const field = "w-full rounded-2xl border border-line bg-transparent px-3.5 py-3 text-ink outline-none focus:border-a2 focus:ring-2 focus:ring-a2/40 [&>option]:text-[#0b1224]";
const info = [
  { i: LuMessageCircle, l: "WhatsApp", v: "+91 93605 16320", href: "https://wa.me/919360516320" },
  { i: LuMail, l: "Email", v: "support@techfewix.com", href: "mailto:support@techfewix.com" },
  { i: LuPhone, l: "Phone", v: "+91 93605 16320" },
  { i: LuMapPin, l: "Office", v: "242, KAVERY NAGAR SOUTH 10TH STREET, THANJAVUR, TAMIL NADU - 613005" },
  { i: LuClock, l: "Hours", v: "Mon–Sat · 10:00 AM–07:00 PM" },
];

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setResult("");

    const form = event.target;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult("Thank you! Your enquiry has been sent successfully.");
        form.reset();
      } else {
        setResult("Unable to send your message. Please try again.");
      }
    } catch (error) {
      setResult("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Page path="/contact">
      <PageHeader eyebrow="Contact" sub="Share a few details and we’ll reply with next steps.">
        Let’s <Grad>talk</Grad> about your project.
      </PageHeader>
      <Sec className="pt-8!">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
          <Reveal className="grid content-start gap-3">
            {info.map(({ i: Icon, l, v, href }) => {
              const inner = <><Icon size={20} className="mt-0.5 shrink-0 text-a2" /><span><span className="block text-xs uppercase tracking-widest text-a2">{l}</span>{v}</span></>;
              const cls = `flex gap-3.5 px-5 py-4 transition-colors ${glass} rounded-2xl`;
              return href ? <a key={l} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:border-a2`}>{inner}</a> : <div key={l} className={cls}>{inner}</div>;
            })}
          </Reveal>
          <Reveal>
            <form onSubmit={onSubmit} className={`grid gap-3.5 p-5 sm:grid-cols-2 sm:p-8 ${glass}`}>
              {[["name", "Name", "text", "name"], ["email", "Email", "email", "email"], ["phone", "Phone", "tel", "tel"]].map(([n, l, t, a]) => (
                <label key={n} className="grid gap-1.5 text-[13px] text-mute">{l}<input name={n} type={t} autoComplete={a} required={n !== "phone"} className={field} /></label>
              ))}
              <label className="grid gap-1.5 text-[13px] text-mute">Service required
                <select name="subject" className={field}>{services.map((s) => <option key={s.title}>{s.title}</option>)}</select>
              </label>
              <label className="grid gap-1.5 text-[13px] text-mute sm:col-span-2">Project details<textarea name="project_details" rows={4} required className={field} /></label>
              <div className="sm:col-span-2">
                <button type="submit" disabled={isSubmitting} className={`rounded-full bg-gradient-to-r from-a1 to-a3 px-7 py-3.5 font-medium text-white shadow-lg shadow-a1/40 transition-opacity hover:cursor-pointer ${
                    isSubmitting ? "cursor-not-allowed opacity-60" : "" }`}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
                <p role="status" className="mt-3 min-h-6 text-a2">{result}</p>
              </div>
            </form>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative mt-10 h-64 overflow-hidden rounded-3xl border border-line md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3138.8818714955723!2d79.1170914784727!3d10.751860000000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab9fea91a5975%3A0x9678f1793726f895!2sTechfewix%20IT%20Consultancy%20And%20Solution!5e1!3m2!1sen!2sin!4v1795786471231!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Techfewix Office Location"
              className="absolute inset-0 size-full"
            />
          </div>
        </Reveal>
      </Sec>
      <Sec>
        <Heading eyebrow="FAQ">Before you <Grad>reach out</Grad>.</Heading>
        <Faq />
      </Sec>
    </Page>
  );
}
