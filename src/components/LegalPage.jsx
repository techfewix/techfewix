import React from "react";

export default function LegalPage({
  title,
  subtitle,
  type,
  sections,
}) {
  return (
    <main className="min-h-screen bg-base text-ink">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-10 h-80 w-80 rounded-full bg-a1/15 blur-[100px]" />
          <div className="absolute top-20 right-1/3 h-64 w-64 rounded-full bg-a3/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold tracking-widest text-a1">
              <span className="h-2 w-2 rounded-full bg-a2" />
              TECHFEWIX / {type}
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-mute sm:text-lg">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-medium text-mute">
              <span className="rounded-full border border-line bg-card px-4 py-2">
                Effective: November 29, 2026
              </span>
              <span className="rounded-full border border-line bg-card px-4 py-2">
                Last Updated: November 29, 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:py-20">

        {/* Table of Contents */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-2xl border border-line bg-card p-5 shadow-sm backdrop-blur-xl">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-mute">
              ON THIS PAGE
            </p>

            <nav className="flex max-h-[55vh] flex-col gap-1 overflow-y-auto">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-mute transition hover:bg-a1/5 hover:text-a1"
                >
                  <span className="shrink-0 font-display text-xs font-bold text-a1/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-5">
                    {section.title}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-6 rounded-xl border border-line bg-base p-4">
              <div className="mb-2 flex items-center gap-2 text-[15px] font-semibold">
                <span className="text-a2">✦</span>
                Need help?
              </div>
              <p className="mb-3 text-sm leading-6 text-mute">
                Have questions about our policies? Get in touch with our team.
              </p>
              <a
                href="mailto:support@techfewix.com"
                className="text-sm font-bold text-a1 hover:text-a3"
              >
                Contact Support →
              </a>
            </div>
          </div>
        </aside>

        {/* Legal Content */}
        <article className="min-w-0">

          <div className="mb-12 rounded-2xl border border-line bg-card p-6 sm:p-8">
            <span className="text-xs font-bold tracking-[0.2em] text-a1">
              {type === "PRIVACY POLICY"
                ? "YOUR PRIVACY MATTERS"
                : "PLEASE READ CAREFULLY"}
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
              {type === "PRIVACY POLICY"
                ? "Your information. Your trust. Our responsibility."
                : "Clear terms. Transparent relationships."}
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-mute">
              {subtitle}
            </p>
          </div>

          <div className="space-y-12">
            {sections.map((section, index) => (
              <section
                id={section.id}
                key={section.id}
                className="scroll-mt-28"
              >
                <div className="mb-5 flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-a1 to-a3 font-display text-sm font-bold text-white shadow-lg shadow-a1/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 pt-1">
                    <h2 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                      {section.title}
                    </h2>
                    <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-a1 via-a2 to-a3" />
                  </div>
                </div>

                <div className="space-y-5 pl-0 text-sm leading-8 text-mute sm:pl-[60px] sm:text-[16px]">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          {/* End */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-line bg-card p-7 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-a1/10 text-2xl text-a1">
              ✓
            </div>

            <h3 className="mt-5 font-display text-xl font-bold">
              Thank you for reading.
            </h3>

            <p className="mt-3 text-sm text-mute">
              We appreciate your trust in Techfewix IT Consulting and Solutions.
            </p>

            <a
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a3 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-a1/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Back to Homepage →
            </a>
          </div>
        </article>
      </section>
    </main>
  );
}