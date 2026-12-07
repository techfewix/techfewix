import React from "react";
import LegalPage from "../components/LegalPage";

const sections = [
  {
    id: "section-1",
    title: "Purpose of the Website",
    content: <>
      <p>
        The Website is provided primarily for informational, promotional,
        and business communication purposes. It presents information about
        Techfewix, our technology capabilities, IT consulting services,
        and software solutions.
      </p>
      <p>Our services may include:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Website design and development.",
          "Mobile application development.",
          "Custom software development.",
          "IT consulting and technology solutions.",
          "API development and third-party integrations.",
          "Cloud deployment and infrastructure management.",
          "Website maintenance and technical support.",
          "Software optimization and related technology services."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        The Website allows prospective B2B and B2C clients to explore our
        services and submit inquiries. It does not provide user accounts,
        automated online bookings, payment processing, or downloadable
        software unless expressly introduced through a separate service
        or platform.
      </p>
      <p>
        Submitting an inquiry does not automatically establish a
        client-consultant relationship, partnership, agency relationship,
        or binding service obligation. Formal engagements require a
        separate written agreement.
      </p>
    </>
  },
  {
    id: "section-2",
    title: "Services and Project Engagements",
    content: <>
      <p>
        Information about our services, capabilities, technologies,
        portfolio, and project examples is provided for general
        informational purposes.
      </p>
      <p>Actual service delivery depends on:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Project requirements and technical feasibility.",
          "Scope of work and agreed deliverables.",
          "Pricing and payment arrangements.",
          "Project timelines and resource availability.",
          "Third-party platforms and infrastructure dependencies.",
          "Written agreements between Techfewix and the client."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        Project proposals, quotations, Statements of Work (SOW),
        Master Services Agreements (MSA), and other written agreements
        may establish additional terms governing a specific engagement.
        In case of conflict, the relevant project agreement prevails
        for that project to the extent of the conflict.
      </p>
      <p>
        We reserve the right to decline inquiries or proposed engagements
        at our discretion, subject to applicable law and existing
        contractual obligations.
      </p>
    </>
  },
  {
    id: "section-3",
    title: "Acceptable Use",
    content: <>
      <p>
        You agree to use this Website only for lawful purposes and in
        a manner that does not violate these Terms or the rights of others.
      </p>
      <p>You must not:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Damage, disable, overburden, or impair Website availability or infrastructure.",
          "Attempt unauthorized access to backend systems, servers, databases, or networks.",
          "Introduce malicious code, viruses, malware, or harmful technologies.",
          "Submit false, misleading, fraudulent, abusive, or spam content.",
          "Use automated scripts, scrapers, or bots to extract Website data without written permission.",
          "Copy, modify, reproduce, or exploit Website content in violation of intellectual property rights.",
          "Interfere with Website security, integrity, or normal operation.",
          "Use the Website for activities violating applicable Indian or international laws."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        We reserve the right to restrict access, block suspicious activity,
        or take appropriate action against misuse of the Website.
      </p>
    </>
  },
  {
    id: "section-4",
    title: "Intellectual Property Rights",
    content: <>
      <p>
        All original content published on this Website, including text,
        articles, logos, trademarks, graphics, illustrations, layouts,
        UI designs, original website code, software components, and
        marketing materials, is owned by Techfewix IT Consulting and
        Solutions or used under appropriate authorization.
      </p>
      <h3 className="font-bold text-ink">4.1 Permitted Use</h3>
      <p>
        You may access, view, and print Website pages for personal use
        or internal business evaluation. You may not reproduce,
        distribute, modify, publish, sell, commercially exploit, or
        otherwise use Website content without prior written permission,
        except where permitted by applicable law.
      </p>
      <h3 className="font-bold text-ink">4.2 Client Project Intellectual Property</h3>
      <p>
        Ownership, licensing, transfer, and usage rights relating to
        software, source code, designs, documentation, project deliverables,
        and other materials developed for clients shall be governed by
        the applicable project agreement. Nothing in these Terms
        automatically transfers ownership of client-specific deliverables.
      </p>
      <h3 className="font-bold text-ink">4.3 Third-Party Intellectual Property</h3>
      <p>
        Third-party trademarks, logos, software, frameworks, libraries,
        and technologies remain the property of their respective owners.
        Their appearance does not imply ownership, sponsorship,
        endorsement, or affiliation unless expressly stated.
      </p>
    </>
  },
  {
    id: "section-5",
    title: "Informational Content and Disclaimer",
    content: <>
      <p>
        Website information, service descriptions, technology explanations,
        portfolio examples, and demonstrations are provided for general
        informational purposes only. They do not constitute formal
        technical, architectural, cybersecurity, financial, legal,
        or professional advice.
      </p>
      <h3 className="font-bold text-ink">5.1 No Guarantee of Results</h3>
      <p>We do not guarantee that:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Website content will always be accurate, complete, or current.",
          "Service descriptions will remain unchanged.",
          "Examples or demonstrations will produce identical results in other environments.",
          "Any particular business, technical, financial, or performance outcome will be achieved."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <h3 className="font-bold text-ink">5.2 Website Provided on an As-Is Basis</h3>
      <p>
        The Website and its content are provided on an "as-is" and
        "as-available" basis, to the maximum extent permitted by law.
        We disclaim express and implied warranties, including
        merchantability, fitness for a particular purpose, accuracy,
        availability, and non-infringement, to the extent permitted by law.
      </p>
      <p>
        We do not guarantee uninterrupted, error-free, secure operation
        or freedom from harmful components.
      </p>
    </>
  },
  {
    id: "section-6",
    title: "Limitation of Liability",
    content: <>
      <p>
        To the maximum extent permitted under applicable law, Techfewix
        shall not be liable for indirect, incidental, special,
        consequential, exemplary, or punitive damages arising from
        your access to or use of the Website.
      </p>
      <p>This includes damages relating to:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Inability to access or use the Website.",
          "Reliance on published information.",
          "Website interruptions, errors, or technical failures.",
          "Unauthorized access to or alteration of internet transmissions.",
          "Third-party websites, platforms, technologies, or services.",
          "Losses relating to profits, revenue, business opportunities, goodwill, data, or business interruption."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        Nothing in these Terms excludes or limits liability that cannot
        lawfully be excluded or limited. Liability arising from a
        separately agreed client engagement is governed by the
        applicable project agreement.
      </p>
    </>
  },
  {
    id: "section-7",
    title: "Third-Party Services and External Links",
    content: <>
      <p>
        Our Website may contain references, integrations, or links to
        third-party websites, platforms, technologies, APIs, software,
        libraries, and online services.
      </p>
      <p>
        We do not control and are not responsible for third-party content,
        accuracy, service changes, interruptions, privacy policies,
        data processing practices, or losses arising from external
        services.
      </p>
      <p>
        The inclusion of a third-party link does not necessarily indicate
        endorsement, partnership, or affiliation. Your use of external
        services is subject to their applicable terms and policies.
      </p>
    </>
  },
  {
    id: "section-8",
    title: "Third-Party Technologies and Dependencies",
    content: <>
      <p>
        Our Website and technology services may reference or rely on
        third-party tools, platforms, hosting providers, frameworks,
        APIs, cloud infrastructure, and external technologies.
      </p>
      <p>
        Their availability, functionality, pricing, licensing, and
        performance may change independently of Techfewix. We are not
        responsible for disruptions, limitations, changes, or failures
        caused by these technologies, except where required by law or
        expressly agreed in writing.
      </p>
      <p>
        Client project responsibilities, costs, dependencies, and
        limitations may be established in the applicable project agreement.
      </p>
    </>
  },
  {
    id: "section-9",
    title: "Website Availability and Maintenance",
    content: <>
      <p>
        We aim to maintain a reliable and accessible Website but do
        not guarantee continuous or uninterrupted availability.
      </p>
      <p>We reserve the right to:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Update or modify Website content and functionality.",
          "Perform maintenance and technical upgrades.",
          "Temporarily suspend Website access.",
          "Restrict access for security or operational reasons.",
          "Discontinue specific Website features or services."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        These actions may occur without prior notice where reasonably
        necessary, subject to applicable law. We are not responsible
        for interruptions beyond our reasonable control, except where
        liability cannot be excluded.
      </p>
    </>
  },
  {
    id: "section-10",
    title: "No Guarantee of Business or Technical Outcomes",
    content: <>
      <p>
        Service descriptions, portfolio projects, case studies,
        demonstrations, technologies, and recommendations do not
        guarantee specific business or technical results.
      </p>
      <p>Unless agreed in a separate written contract, we do not guarantee:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Specific search engine rankings or SEO results.",
          "Particular sales, revenue, or business growth.",
          "Uninterrupted operation of developed applications.",
          "Complete protection against all cybersecurity threats.",
          "Specific application performance in every environment.",
          "Compatibility with every third-party platform or device.",
          "Availability or continued support of external technologies."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        Project outcomes depend on technical requirements, client
        participation, third-party dependencies, infrastructure,
        and other relevant factors.
      </p>
    </>
  },
  {
    id: "section-11",
    title: "Changes to These Terms",
    content: <>
      <p>
        We may update, revise, or modify these Terms at any time to
        reflect changes in our business operations, Website functionality,
        services, or applicable legal requirements.
      </p>
      <p>
        Changes will be published on this page along with an updated
        Last Updated date. Continued use of the Website after revised
        Terms are published constitutes acceptance of the updated
        Terms, to the extent permitted by law.
      </p>
      <p>We encourage visitors to review this page periodically.</p>
    </>
  },
  {
    id: "section-12",
    title: "Governing Law and Jurisdiction",
    content: <>
      <p>
        These Terms shall be governed by and interpreted in accordance
        with the laws of India.
      </p>
      <p>
        Subject to applicable law, disputes relating to these Terms
        or Website use shall be subject to the jurisdiction of competent
        courts in Thanjavur, Tamil Nadu, India, provided such courts
        have territorial and legal jurisdiction.
      </p>
      <p>
        Nothing in this section limits any rights or remedies available
        under applicable law.
      </p>
    </>
  },
  {
    id: "section-13",
    title: "Contact Information",
    content: <>
      <p>
        If you have questions, concerns, or requests regarding these
        Terms of Use or your use of our Website, please contact us.
      </p>
      <div className="rounded-2xl border border-line bg-card p-6">
        <h3 className="font-display text-lg font-bold text-ink">
          Techfewix IT Consulting and Solutions
        </h3>
        <p className="mt-3">
          Website:{" "}
          <a className="text-a1 hover:underline" href="https://techfewix.com" target="_blank" rel="noopener noreferrer">
            https://techfewix.com
          </a>
        </p>
        <p>
          Email:{" "}
          <a className="text-a1 hover:underline" href="mailto:support@techfewix.com">
            support@techfewix.com
          </a>
        </p>
        <p>Location: India</p>
      </div>
    </>
  }
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      type="TERMS OF USE"
      subtitle="Please review the terms governing your access to and use of the Techfewix website and services."
      sections={sections}
    />
  );
}