import React from "react";
import {
  BadgeCheck,
  Bell,
  ClipboardList,
  FileCheck,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import SectionHeading from "./section-heading";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Employers",
    description:
      "Every company on HireBangla has a real profile, logo and website, so you always know who you are applying to.",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    icon: Sparkles,
    title: "AI Career Guidance",
    description:
      "Tell us your skills and get tailored job options, a learning roadmap and practical next steps in seconds.",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    icon: FileCheck,
    title: "ATS Resume Analysis",
    description:
      "Upload your resume and receive an ATS compatibility score with prioritised fixes before you apply.",
    color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  },
  {
    icon: Search,
    title: "Smart Search & Filters",
    description:
      "Narrow thousands of listings by title, city, job type and remote, hybrid or on-site work.",
    color:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  {
    icon: ClipboardList,
    title: "Application Tracking",
    description:
      "See the live status of every application in one place, from Submitted to Hired.",
    color:
      "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  },
  {
    icon: Bell,
    title: "Instant Email Updates",
    description:
      "Get notified the moment a recruiter updates your application, so you never miss an opportunity.",
    color: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
  },
];

const Features = () => {
  return (
    <section className="bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          icon={Star}
          badge="Why HireBangla"
          title="Everything You Need to Get Hired"
          description="More than a job board. HireBangla combines a curated job market with AI tools that help you stand out."
          className="mb-14"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-7 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.color}`}
              >
                <feature.icon size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm opacity-80">
          <span className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" />
            Free for job seekers, forever
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" />
            No hidden fees for recruiters
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" />
            Your data stays private and secure
          </span>
        </div>
      </div>
    </section>
  );
};

export default Features;
