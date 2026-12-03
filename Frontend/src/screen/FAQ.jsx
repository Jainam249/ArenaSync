import React, { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I create a team?",
      answer: "Go to 'My Teams' → 'Create Team'. Fill in your team name, select a tournament and sport, then submit. You'll become the team captain."
    },
    {
      question: "How do I register for a tournament?",
      answer: "Browse tournaments, click on 'Register Team', either use an existing team or create a new one, then submit your registration."
    },
    {
      question: "How long does registration approval take?",
      answer: "Registration approval typically takes 24-48 hours. You'll receive a notification once approved."
    },
    {
      question: "Can I join multiple teams?",
      answer: "Yes, you can join multiple teams across different tournaments, but you cannot join multiple teams in the same tournament."
    },
    {
      question: "How do I invite players to my team?",
      answer: "Share your team ID with players. They can search for your team and request to join. As captain, you can approve or reject requests."
    },
    {
      question: "What happens if I forget my password?",
      answer: "Click 'Forgot Password' on the login page, enter your email, and follow the instructions to reset your password."
    },
    {
      question: "How do I contact support?",
      answer: "Visit the Contact page or email us at support@arenasync.com"
    },
    {
      question: "Is there a fee to participate?",
      answer: "Fees vary by tournament. Check individual tournament details for registration fees."
    },
    {
      question: "Can I edit my team after creation?",
      answer: "Yes, team captains can edit team details and manage player requests from the My Teams dashboard."
    },
    {
      question: "How are matches scheduled?",
      answer: "Matches are scheduled by tournament organizers. You'll receive notifications when your team's matches are scheduled."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="!mx-auto !max-w-3xl !px-5 !py-10">
      <header className="!mb-10 !text-center">
        <h1 className="!mb-2.5 !text-3xl !font-bold !text-slate-900 sm:!text-4xl dark:!text-slate-100">
          Frequently Asked Questions
        </h1>
        <p className="!text-base !text-slate-600 sm:!text-lg dark:!text-slate-400">
          Find answers to common questions about ArenaSync
        </p>
      </header>

      <div className="!flex !flex-col !gap-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="!overflow-hidden !rounded-xl !border !border-slate-200 !bg-white !shadow-xs !transition dark:!border-white/10 dark:!bg-slate-900/95"
          >
            <div
              role="button"
              tabIndex={0}
              className="!flex !w-full !cursor-pointer !items-center !gap-4 !px-5 !py-4 !text-left !transition hover:!bg-slate-100 dark:hover:!bg-slate-800/60"
              onClick={() => toggleFAQ(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFAQ(index);
                }
              }}
              aria-expanded={openIndex === index}
            >
              <span className="!w-6 !shrink-0 !text-center !text-xl !font-bold !text-[#0F4C81] dark:!text-sky-400">
                {openIndex === index ? "−" : "+"}
              </span>
              <h3 className="!m-0 !text-base !font-semibold !text-slate-900 dark:!text-slate-100">
                {faq.question}
              </h3>
            </div>
            {openIndex === index && (
              <div className="!border-t !border-slate-200 !bg-white !px-5 !pb-5 !pl-14 dark:!border-white/10 dark:!bg-slate-900/95">
                <p className="!mt-3.5 !text-sm !leading-relaxed !text-slate-600 dark:!text-slate-300">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}