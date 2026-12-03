import React from "react";

export default function AboutUs() {
  const features = [
    {
      icon: "🏆",
      title: "Tournament Management",
      description: "Create and manage tournaments with ease",
    },
    {
      icon: "👥",
      title: "Team Registration",
      description: "Easy team registration and player management",
    },
    {
      icon: "⚽",
      title: "Match Scheduling",
      description: "Automated match scheduling and updates",
    },
    {
      icon: "📊",
      title: "Live Analytics",
      description: "Real-time statistics and insights",
    },
  ];

  return (
    <div className="!mx-auto !max-w-6xl !px-5 !py-10">
      <header className="!mb-12 !rounded-2xl !bg-gradient-to-br !from-[#0F4C81] !to-sky-700 !px-6 !py-12 !text-center !text-white !shadow-lg">
        <h1 className="!mb-3 !text-3xl !font-extrabold !text-white sm:!text-4xl">About ArenaSync</h1>
        <p className="!text-base !text-sky-100 sm:!text-lg">
          Revolutionizing Sports Tournament Management
        </p>
      </header>

      <div className="!space-y-10">
        <section className="!rounded-2xl !border !border-slate-200 !bg-white !p-6 !shadow-xs sm:!p-8 dark:!border-white/10 dark:!bg-slate-900/95">
          <h2 className="!mb-3 !text-2xl !font-bold !text-slate-900 dark:!text-slate-100">
            Our Mission
          </h2>
          <p className="!leading-relaxed !text-slate-600 dark:!text-slate-300">
            To provide a seamless platform for organizing, managing, and participating in sports tournaments, making competitive sports accessible to everyone, everywhere.
          </p>
        </section>

        <section>
          <h2 className="!mb-5 !text-2xl !font-bold !text-slate-900 dark:!text-slate-100">
            What We Offer
          </h2>
          <div className="!grid !grid-cols-1 !gap-5 sm:!grid-cols-2 lg:!grid-cols-4">
            {features.map((item) => (
              <div
                key={item.title}
                className="!rounded-xl !border !border-slate-200 !bg-white !p-6 !text-center !shadow-xs !transition hover:!-translate-y-1 hover:!shadow-md dark:!border-white/10 dark:!bg-slate-900/95"
              >
                <div className="!mb-3 !text-3xl">{item.icon}</div>
                <h3 className="!mb-2 !text-lg !font-bold !text-slate-900 dark:!text-slate-100">
                  {item.title}
                </h3>
                <p className="!text-sm !text-slate-600 dark:!text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="!rounded-2xl !border !border-slate-200 !bg-white !p-6 !shadow-xs sm:!p-8 dark:!border-white/10 dark:!bg-slate-900/95">
          <h2 className="!mb-3 !text-2xl !font-bold !text-slate-900 dark:!text-slate-100">
            Our Vision
          </h2>
          <p className="!leading-relaxed !text-slate-600 dark:!text-slate-300">
            To become the go-to platform for sports enthusiasts, organizers, and players worldwide, fostering a community of fair play and competitive excellence.
          </p>
        </section>

        <section className="!rounded-2xl !border !border-slate-200 !bg-white !p-6 !shadow-xs sm:!p-8 dark:!border-white/10 dark:!bg-slate-900/95">
          <h2 className="!mb-3 !text-2xl !font-bold !text-slate-900 dark:!text-slate-100">
            Why Choose Us?
          </h2>
          <p className="!leading-relaxed !text-slate-600 dark:!text-slate-300">
            With intuitive design, real-time updates, and comprehensive features, ArenaSync makes tournament management effortless. Join thousands of satisfied users who trust us for their sports events.
          </p>
        </section>
      </div>
    </div>
  );
}