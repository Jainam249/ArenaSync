import React from "react";

export default function Privacy() {
  return (
    <article className="!mx-auto !max-w-4xl !px-5 !py-10">
      <header className="!mb-10 !border-b !border-slate-200 !pb-6 !text-center dark:!border-white/10">
        <h1 className="!mb-2 !text-3xl !font-bold !text-slate-900 sm:!text-4xl dark:!text-slate-100">
          Privacy Policy
        </h1>
        <p className="!text-sm !text-slate-500 dark:!text-slate-400">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <div className="!space-y-6 !rounded-2xl !border !border-slate-200 !bg-white !p-6 !shadow-xs sm:!p-8 dark:!border-white/10 dark:!bg-slate-900/95">
        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Information We Collect</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            We collect personal information including name, email, phone number, and profile information when you register for an account.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">How We Use Your Information</h2>
          <ul className="!list-disc !space-y-1.5 !pl-5 !text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            <li>To create and manage your account</li>
            <li>To process tournament registrations</li>
            <li>To send notifications and updates</li>
            <li>To improve our services</li>
            <li>To communicate with you about events</li>
          </ul>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Data Security</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            We implement industry-standard security measures to protect your data. Your password is encrypted and never stored in plain text.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Third-Party Sharing</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            We do not sell your personal information. Data is only shared with tournament organizers for participation purposes.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Your Rights</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            You can access, update, or delete your account information at any time through your profile settings.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Cookies</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            We use cookies to enhance your browsing experience and maintain login sessions.
          </p>
        </section>

        <section>
          <h2 className="!mb-2 !text-lg !font-bold !text-[#0F4C81] dark:!text-sky-400">Contact Us</h2>
          <p className="!text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
            For privacy concerns, email us at privacy@arenasync.com
          </p>
        </section>
      </div>
    </article>
  );
}