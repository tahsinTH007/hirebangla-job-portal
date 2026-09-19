import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  Route,
  Search,
  Send,
  UserPlus,
  Users,
  LucideIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import SectionHeading from "./section-heading";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Track {
  audience: string;
  tagline: string;
  icon: LucideIcon;
  accent: string;
  steps: Step[];
  cta: { label: string; href: string };
}

const tracks: Track[] = [
  {
    audience: "For Job Seekers",
    tagline: "From sign-up to offer letter in four simple steps.",
    icon: Briefcase,
    accent: "bg-blue-600",
    steps: [
      {
        icon: UserPlus,
        title: "Create your free account",
        description:
          "Register as a job seeker in under a minute with just your name and email.",
      },
      {
        icon: FileText,
        title: "Build your profile",
        description:
          "Add your skills, a short bio and upload your resume so employers can find you.",
      },
      {
        icon: Search,
        title: "Search & apply",
        description:
          "Filter jobs by title, location, type and work mode, then apply with one click.",
      },
      {
        icon: ClipboardList,
        title: "Track your applications",
        description:
          "Follow every application from Submitted to Hired and get email updates along the way.",
      },
    ],
    cta: { label: "Start Job Hunting", href: "/register" },
  },
  {
    audience: "For Recruiters",
    tagline: "Reach thousands of qualified candidates across Bangladesh.",
    icon: Users,
    accent: "bg-red-500",
    steps: [
      {
        icon: UserPlus,
        title: "Register as a recruiter",
        description:
          "Create a recruiter account and verify your email to get started.",
      },
      {
        icon: Building2,
        title: "Set up your company",
        description:
          "Add your company name, logo, website and a description candidates will see.",
      },
      {
        icon: Send,
        title: "Post a job in minutes",
        description:
          "Describe the role, salary, location and openings. Your listing goes live instantly.",
      },
      {
        icon: ClipboardList,
        title: "Review & hire",
        description:
          "Browse applicants, open their resumes and update statuses from one dashboard.",
      },
    ],
    cta: { label: "Start Hiring", href: "/register" },
  },
];

const HowItWorks = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading
        icon={Route}
        badge="How It Works"
        title="Simple Steps to Success"
        description="Whether you are looking for your next role or your next hire, HireBangla keeps the process short and transparent."
        className="mb-14"
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {tracks.map((track) => (
          <div
            key={track.audience}
            className="rounded-2xl border bg-card shadow-sm p-6 md:p-8 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`h-12 w-12 rounded-xl flex items-center justify-center text-white ${track.accent}`}
              >
                <track.icon size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{track.audience}</h3>
                <p className="text-sm opacity-70">{track.tagline}</p>
              </div>
            </div>

            <ol className="relative space-y-6 mb-8">
              {/* Vertical connector line between step numbers */}
              <div className="absolute left-5 top-5 bottom-5 w-px bg-border" />
              {track.steps.map((step, index) => (
                <li key={step.title} className="relative flex gap-5">
                  <div className="relative z-10 h-10 w-10 shrink-0 rounded-full border-2 border-blue-600 bg-background flex items-center justify-center font-bold text-blue-600">
                    {index + 1}
                  </div>
                  <div className="pt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon size={16} className="text-blue-600" />
                      <h4 className="font-semibold">{step.title}</h4>
                    </div>
                    <p className="text-sm opacity-70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href={track.cta.href} className="mt-auto">
              <Button variant="outline" className="w-full h-11 gap-2 group">
                {track.cta.label}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
