
import React from "react";
import LegalPage from "../components/LegalPage";

const sections = [
  {
    id: "section-1",
    title: "Information We Collect",
    content: <>
      <p>
        We collect information that you voluntarily provide and certain
        technical information automatically generated when you access
        our Website.
      </p>
      <h3 className="font-bold text-ink">1.1 Contact and Inquiry Information</h3>
      <p>When you submit a contact form, project inquiry, or business request, we may collect:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Full name.",
          "Email address.",
          "Phone number.",
          "Company or organization name, if provided.",
          "Project requirements and descriptions.",
          "Additional information voluntarily included in your message."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        We use this information to understand your requirements,
        respond to inquiries, and evaluate potential business engagements.
      </p>
      <h3 className="font-bold text-ink">1.2 Website Usage and Analytics Data</h3>
      <p>
        Technical and usage information may be collected through server
        logs, cookies, and analytics technologies, including:
      </p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "IP address.",
          "Browser type and version.",
          "Device type and operating system.",
          "Referring website or URL.",
          "Pages visited and time spent on pages.",
          "General interaction and navigation information.",
          "Website performance and diagnostic information."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        We use Google Analytics to understand visitor interactions and
        improve Website functionality, performance, and user experience.
        Analytics collection may involve cookies or similar technologies,
        subject to applicable consent requirements and privacy settings.
      </p>
    </>
  },
  {
    id: "section-2",
    title: "How We Use Your Information",
    content: <>
      <p>We use collected information for legitimate business and operational purposes, including:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Responding to contact forms, project inquiries, and service requests.",
          "Understanding customer requirements and evaluating potential projects.",
          "Communicating with prospective clients through email or telephone.",
          "Providing information about our IT consulting and technology services.",
          "Managing business correspondence and potential client relationships.",
          "Monitoring Website performance, functionality, and visitor engagement.",
          "Identifying and preventing spam, fraud, unauthorized access, and security threats.",
          "Maintaining and improving our Website and business operations.",
          "Complying with applicable legal, regulatory, and contractual obligations."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        We do not use contact-form information for unrelated purposes
        without an appropriate legal basis or consent, where required.
      </p>
    </>
  },
  {
    id: "section-3",
    title: "Handling of Project Details and Client Data",
    content: <>
      <h3 className="font-bold text-ink">3.1 Initial Website Inquiries</h3>
      <p>
        Information submitted through Website contact or project inquiry
        forms is transmitted to our official business email address:
      </p>
      <a className="font-semibold text-a1 hover:underline" href="mailto:support@techfewix.com">
        support@techfewix.com
      </a>
      <p>
        This information is used to review your request, understand
        project requirements, and initiate communication.
      </p>
      <p>
        Please do not submit passwords, API keys, confidential system
        credentials, financial account details, sensitive personal
        information, or regulated production data through public forms.
      </p>
      <h3 className="font-bold text-ink">3.2 Formal Client Engagements</h3>
      <p>
        During active engagements, clients may share confidential
        business information, technical documentation, system access,
        proprietary assets, or other project-related data.
      </p>
      <p>
        Such information is handled according to applicable project
        agreements, MSAs, SOWs, NDAs, or other written contractual
        arrangements. This Privacy Policy does not replace or override
        confidentiality, security, ownership, or data-processing
        obligations established under those agreements.
      </p>
    </>
  },
  {
    id: "section-4",
    title: "Cookies and Tracking Technologies",
    content: <>
      <p>
        Our Website may use cookies and similar technologies to support
        functionality, analyze traffic, understand visitor behavior,
        and improve user experience.
      </p>
      <h3 className="font-bold text-ink">4.1 Google Analytics</h3>
      <p>
        We use Google Analytics, a web analytics service provided by
        Google LLC. It may use cookies or similar technologies to
        collect information about pages visited, session activity,
        device information, and general traffic patterns.
      </p>
      <h3 className="font-bold text-ink">4.2 Managing Cookies</h3>
      <p>
        You can manage or disable cookies through browser settings.
        Where applicable, we will provide consent or preference controls
        for non-essential cookies and tracking technologies in accordance
        with applicable legal requirements.
      </p>
      <p>
        Disabling certain cookies may affect Website functionality.
        You may also use the Google Analytics Opt-out Browser Add-on
        to opt out of Google Analytics tracking across supported websites.
      </p>
    </>
  },
  {
    id: "section-5",
    title: "Third-Party Service Providers",
    content: <>
      <p>
        We may use trusted third-party service providers to operate,
        maintain, secure, and improve our Website and business
        communications. These providers may process information on
        our behalf for the purposes described in this policy.
      </p>
      <h3 className="font-bold text-ink">5.1 Vercel Inc.</h3>
      <p>
        Our Website is hosted on Vercel. Vercel may process technical
        information, server logs, IP addresses, and network traffic
        data to deliver, maintain, and secure our Website.
      </p>
      <h3 className="font-bold text-ink">5.2 Google LLC</h3>
      <p>
        We use Google Analytics to understand Website traffic,
        visitor engagement, and usage patterns. Google may process
        analytics information according to its applicable policies.
      </p>
      <h3 className="font-bold text-ink">5.3 Email Service Providers</h3>
      <p>
        Email services help us receive, store, and respond to inquiries
        submitted through our Website and sent to support@techfewix.com.
      </p>
      <h3 className="font-bold text-ink">5.4 Other Service Providers</h3>
      <p>
        We may engage additional providers for Website security,
        spam prevention, infrastructure management, technical
        maintenance, and business operations.
      </p>
      <p>
        We do not sell, rent, or trade your personal information.
        We take reasonable steps to ensure providers handling
        personal information are subject to appropriate
        confidentiality, security, and contractual obligations.
      </p>
    </>
  },
  {
    id: "section-6",
    title: "International Data Processing",
    content: <>
      <p>
        Some third-party service providers may operate infrastructure
        or servers outside India. Information collected through our
        Website may therefore be processed or stored in jurisdictions
        outside India, depending on provider infrastructure.
      </p>
      <p>
        Where applicable, we take reasonable steps to ensure such
        processing and transfers comply with applicable Indian data
        protection laws and relevant contractual or regulatory requirements.
      </p>
    </>
  },
  {
    id: "section-7",
    title: "Data Retention",
    content: <>
      <p>
        We retain personal information only for as long as reasonably
        necessary to fulfill the purposes for which it was collected.
      </p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        <li>Contact and inquiry information may be retained to respond to requests, evaluate opportunities, and maintain correspondence.</li>
        <li>Client-related information may be retained according to applicable project agreements and contractual obligations.</li>
        <li>Technical logs and analytics information may be retained according to service-provider policies and configurations.</li>
        <li>Certain information may be retained longer where required by law, regulation, or legitimate dispute-resolution requirements.</li>
      </ul>
      <p>
        When information is no longer required, we take reasonable
        steps to securely delete, anonymize, or otherwise dispose
        of it, subject to legal retention requirements.
      </p>
    </>
  },
  {
    id: "section-8",
    title: "Data Security",
    content: <>
      <p>
        We implement reasonable technical and organizational security
        measures designed to protect personal information against
        unauthorized access, alteration, disclosure, destruction,
        or misuse.
      </p>
      <p>These measures may include:</p>
      <ul className="list-disc space-y-2 pl-6 marker:text-a1">
        {[
          "Secure HTTPS connections.",
          "Restricted access to business communications and inquiry information.",
          "Appropriate access controls for systems and infrastructure.",
          "Security updates and maintenance of Website infrastructure.",
          "Reasonable safeguards when engaging third-party service providers."
        ].map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>
        No method of internet transmission, electronic storage,
        or online communication can be guaranteed completely secure.
        We therefore cannot guarantee absolute security of information
        transmitted through the internet.
      </p>
    </>
  },
  {
    id: "section-9",
    title: "Your Privacy Rights",
    content: <>
      <p>
        Subject to applicable Indian data protection laws, including
        the Digital Personal Data Protection Act, 2023, and rules
        made thereunder, to the extent applicable and in accordance
        with their respective commencement dates, you may have rights
        relating to your personal information.
      </p>
      <ul className="list-disc space-y-3 pl-6 marker:text-a1">
        <li><strong className="text-ink">Right to Access:</strong> Request information about personal data we process, including a summary and relevant processing information where required by law.</li>
        <li><strong className="text-ink">Right to Correction:</strong> Request correction or updating of inaccurate or incomplete personal information.</li>
        <li><strong className="text-ink">Right to Erasure:</strong> Request deletion of personal information where applicable, subject to lawful retention requirements.</li>
        <li><strong className="text-ink">Right to Withdraw Consent:</strong> Withdraw consent where processing is based on your consent.</li>
        <li><strong className="text-ink">Right to Grievance Redressal:</strong> Raise concerns or complaints regarding personal information processing.</li>
        <li><strong className="text-ink">Right to Nominate:</strong> Exercise nomination rights where provided under applicable law.</li>
      </ul>
      <p>
        To exercise an applicable right, contact us using the details
        in the Contact and Grievance Redressal section. We may request
        reasonable information to verify your identity.
      </p>
      <p>
        Withdrawal of consent does not affect the lawfulness of
        processing carried out before such withdrawal.
      </p>
    </>
  },
  {
    id: "section-10",
    title: "Children's Privacy",
    content: <>
      <p>
        Our Website is intended for general audiences, prospective
        clients, businesses, and individuals seeking technology-related
        services. We do not knowingly request personal information
        from children through our Website contact forms.
      </p>
      <p>
        Where applicable under Indian data protection laws, we will
        comply with requirements relating to children's personal data,
        including applicable age-related consent and other statutory
        obligations.
      </p>
      <p>
        If you believe a child has submitted personal information
        through our Website in circumstances where such processing
        is not permitted, please contact us so we can take appropriate action.
      </p>
    </>
  },
  {
    id: "section-11",
    title: "Third-Party Websites and External Links",
    content: <>
      <p>
        Our Website may contain links to third-party websites,
        platforms, or online resources. These websites operate
        independently and may have their own privacy policies,
        cookie practices, and data collection procedures.
      </p>
      <p>
        We do not control or assume responsibility for the privacy
        practices, content, security, or policies of third-party
        websites. We encourage visitors to review applicable
        privacy policies before providing personal information
        to external services.
      </p>
    </>
  },
  {
    id: "section-12",
    title: "Changes to This Privacy Policy",
    content: <>
      <p>
        We may update or modify this Privacy Policy to reflect changes
        in business operations, Website functionality, third-party
        services, or applicable legal requirements.
      </p>
      <p>
        Updates will be published on this page with a revised
        Last Updated date. We encourage visitors to review this
        page periodically.
      </p>
    </>
  },
  {
    id: "section-13",
    title: "Contact and Grievance Redressal",
    content: <>
      <p>
        If you have questions, concerns, requests, or complaints
        regarding this Privacy Policy or our personal data handling
        practices, please contact us.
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
        <p className="mt-3 font-semibold text-ink">
          Subject Line: Privacy Request / Data Protection Grievance
        </p>
        <p>
          We will review and address privacy-related requests and
          grievances within the applicable timelines prescribed
          under relevant laws.
        </p>
      </div>
    </>
  }
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      type="PRIVACY POLICY"
      subtitle="Your privacy matters to us. Learn how Techfewix collects, uses, protects, and manages your personal information."
      sections={sections}
    />
  );
}
