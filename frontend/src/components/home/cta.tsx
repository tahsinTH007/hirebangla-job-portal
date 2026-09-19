"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Search, Send } from "lucide-react";
import { Button } from "../ui/button";
import { useAppData } from "@/app/context/AppContext";

const Cta = () => {
  const { isAuth, user } = useAppData();

  const isRecruiter = isAuth && user?.role === "recruiter";
  const isJobSeeker = isAuth && user?.role === "jobseeker";

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Job seekers */}
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 text-white p-8 md:p-12">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
          <div className="relative space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-sm font-medium">
              <Briefcase size={16} />
              For Job Seekers
            </div>
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              Ready to find your next role?
            </h3>
            <p className="text-blue-100 text-lg max-w-md">
              Join thousands of professionals who found their dream job through
              HireBangla. It only takes a minute to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {isJobSeeker ? (
                <Link href="/jobs">
                  <Button
                    size="lg"
                    className="h-12 px-8 gap-2 bg-none bg-white text-blue-700 hover:bg-blue-50"
                  >
                    <Search size={18} />
                    Browse Jobs
                    <ArrowRight size={18} />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/register">
                    <Button
                      size="lg"
                      className="h-12 px-8 gap-2 bg-none bg-white text-blue-700 hover:bg-blue-50"
                    >
                      Create Free Account
                      <ArrowRight size={18} />
                    </Button>
                  </Link>
                  <Link href="/jobs">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 px-8 gap-2 border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    >
                      <Search size={18} />
                      Browse Jobs
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Recruiters */}
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-800 text-white p-8 md:p-12 border border-slate-700">
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-red-500/20 blur-2xl" />
          <div className="relative space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-sm font-medium">
              <Building2 size={16} />
              For Recruiters
            </div>
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              Hiring? Reach the right talent.
            </h3>
            <p className="text-slate-300 text-lg max-w-md">
              Create your company profile, post openings in minutes and manage
              every applicant from a single dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href={isRecruiter ? "/account" : "/register"}>
                <Button
                  size="lg"
                  className="h-12 px-8 gap-2 bg-none bg-red-500 hover:bg-red-600 text-white"
                >
                  <Send size={18} />
                  {isRecruiter ? "Post a Job" : "Start Hiring"}
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 gap-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  Talk to Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
