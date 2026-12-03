import React from "react";

export default function Terms() {
  return (
    <article className="!mx-auto !max-w-4xl !px-5 !py-10">
      <header className="!mb-10 !border-b !border-slate-200 !pb-6 !text-center dark:!border-white/10">
        <h1 className="!mb-2 !text-3xl !font-bold !text-slate-900 sm:!text-4xl dark:!text-slate-100">
          Terms &amp; Conditions
        </h1>
        <p className="!text-sm !text-slate-500 dark:!text-slate-400">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <div className="!space-y-6 !rounded-2xl !border !border-slate-200 !bg-white !p-6 !shadow-xs sm:!p-8 dark:!border-white/10 dark:!bg-slate-900/95">
        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">1. Acceptance of Terms</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            By accessing and using ArenaSync, you agree to be bound by these Terms &amp; Conditions. If you disagree with any part, please do not use our service.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">2. User Accounts</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            You must provide accurate information when creating an account. You are responsible for maintaining the security of your account and all activities that occur under your account.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">3. Tournament Participation</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            All tournament rules must be followed. Any violation may result in disqualification or account suspension. Tournament organizers have the final say in all decisions.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">4. Payments &amp; Refunds</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            Registration fees are non-refundable unless a tournament is canceled by the organizer. Refund requests are handled on a case-by-case basis.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">5. Code of Conduct</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            Users must maintain respectful behavior. Harassment, cheating, or unsportsmanlike conduct is prohibited. We reserve the right to remove any user violating these terms.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">6. Intellectual Property</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            All content on ArenaSync is protected by copyright. You may not copy, distribute, or create derivative works without permission.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">7. Limitation of Liability</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            ArenaSync is not responsible for any damages arising from the use of our service. We provide the platform &quot;as is&quot; without warranties.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">8. Modifications</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            We reserve the right to modify these terms at any time. Continued use constitutes acceptance of the modified terms.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">9. Contact</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            For questions about these terms, contact us at legal@arenasync.com
          </p>
        </section>
      </div>
    </article>
  );
}