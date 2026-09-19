"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, CircleHelp } from "lucide-react";
import { Button } from "../ui/button";
import SectionHeading from "./section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is HireBangla free to use?",
    answer:
      "Yes. Creating a profile, searching jobs, applying and using the AI career guide and resume analyser is completely free for job seekers. Recruiters can create a company profile and post jobs at no cost as well.",
  },
  {
    question: "How do I apply for a job?",
    answer:
      "Sign in as a job seeker, open any job listing and click Easy Apply. Your profile and uploaded resume are sent to the recruiter, and you can follow the status under My Applications.",
  },
  {
    question: "How does the AI career guidance work?",
    answer:
      "Add the skills you already have and our AI advisor suggests suitable job roles, explains why they fit, and builds a learning roadmap with concrete next steps to level up your career.",
  },
  {
    question: "What does the ATS resume analyser check?",
    answer:
      "It scores your PDF resume for formatting, keywords, structure and readability the way an Applicant Tracking System would, then lists prioritised, actionable fixes and the things you are already doing well.",
  },
  {
    question: "How do I post a job as a recruiter?",
    answer:
      "Register with the recruiter role, go to your account page to create your company profile, then post a job with its title, description, salary, location, type and number of openings. It goes live immediately.",
  },
];

const FaqPreview = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <SectionHeading
              icon={CircleHelp}
              badge="FAQ"
              title="Frequently Asked Questions"
              description="Quick answers to the questions we hear most often from job seekers and recruiters."
              align="left"
              className="mb-6"
            />
            <Link href="/faq">
              <Button variant="outline" className="gap-2 h-11 group">
                View All FAQs
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>
            </Link>
          </div>

          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={cn(
                    "rounded-2xl border bg-card transition-colors",
                    isOpen && "border-blue-300 dark:border-blue-700"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold">{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={cn(
                        "shrink-0 text-blue-600 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed opacity-80">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqPreview;
