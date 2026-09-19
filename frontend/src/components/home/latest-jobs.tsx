import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock,
  DollarSign,
  Globe,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Job } from "@/lib/types";
import { formatRelativeDate, formatSalary } from "@/lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import SectionHeading from "./section-heading";
import CompanyLogo from "./company-logo";

interface LatestJobsProps {
  jobs: Job[];
  loading: boolean;
}

const JobCardSkeleton = () => (
  <div className="p-6 rounded-2xl border bg-card animate-pulse space-y-4">
    <div className="flex items-center gap-4">
      <div className="h-14 w-14 rounded-xl bg-secondary" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-secondary" />
        <div className="h-3 w-1/2 rounded bg-secondary" />
      </div>
    </div>
    <div className="flex gap-2">
      <div className="h-5 w-20 rounded-full bg-secondary" />
      <div className="h-5 w-16 rounded-full bg-secondary" />
    </div>
    <div className="space-y-2">
      <div className="h-3 w-full rounded bg-secondary" />
      <div className="h-3 w-2/3 rounded bg-secondary" />
    </div>
  </div>
);

const LatestJobs = ({ jobs, loading }: LatestJobsProps) => {
  const latest = jobs.slice(0, 6);

  // Unique companies from the current listings, for the "hiring now" strip.
  const companies = Array.from(
    new Map(
      jobs.map((job) => [
        job.company_id,
        { id: job.company_id, name: job.company_name, logo: job.company_logo },
      ])
    ).values()
  ).slice(0, 8);

  return (
    <section className="bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeading
            icon={Briefcase}
            badge="Fresh Opportunities"
            title="Latest Job Openings"
            description="Hand-picked from the newest listings posted by verified employers. New roles are added every day."
            align="left"
          />
          <Link href="/jobs" className="shrink-0">
            <Button variant="outline" size="lg" className="gap-2 h-12">
              View All Jobs
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <JobCardSkeleton key={index} />
            ))}
          </div>
        ) : latest.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((job) => (
              <Link
                key={job.job_id}
                href={`/jobs/${job.job_id}`}
                className="group flex flex-col p-6 rounded-2xl border bg-card shadow-sm hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-14 w-14 shrink-0 rounded-xl border bg-background flex items-center justify-center overflow-hidden p-1.5">
                    <CompanyLogo
                      src={job.company_logo}
                      alt={job.company_name}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-lg leading-snug line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm opacity-70 line-clamp-1">
                      {job.company_name || "Company"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  >
                    {job.job_type}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                  >
                    <Globe size={12} />
                    {job.work_location}
                  </Badge>
                  {job.role && (
                    <Badge
                      variant="secondary"
                      className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
                    >
                      {job.role}
                    </Badge>
                  )}
                </div>

                <p className="text-sm opacity-70 line-clamp-2 mb-5">
                  {job.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-y-2 gap-x-3 text-sm pt-4 border-t">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin size={15} className="text-red-500 shrink-0" />
                    <span className="truncate">
                      {job.location || "Bangladesh"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <DollarSign
                      size={15}
                      className="text-green-600 shrink-0"
                    />
                    <span className="truncate">{formatSalary(job.salary)}</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2 opacity-70">
                    <Clock size={15} className="text-orange-500 shrink-0" />
                    <span>Posted {formatRelativeDate(job.created_at)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border bg-card p-12 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30">
              <Sparkles className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold">No openings to show right now</h3>
            <p className="opacity-70 max-w-md mx-auto">
              New jobs are posted every day. Check the jobs page for the full
              list or come back soon.
            </p>
            <Link href="/jobs">
              <Button className="gap-2">
                Browse All Jobs
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        )}

        {companies.length >= 3 && (
          <div className="mt-14 text-center">
            <p className="text-sm font-medium uppercase tracking-wider opacity-60 mb-6">
              Companies hiring on HireBangla right now
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {companies.map((company) => (
                <Link
                  key={company.id}
                  href={`/company/${company.id}`}
                  title={company.name}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl border bg-card hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <div className="h-8 w-8 rounded-md overflow-hidden flex items-center justify-center bg-background">
                    <CompanyLogo
                      src={company.logo}
                      alt={company.name}
                      iconSize={18}
                    />
                  </div>
                  <span className="text-sm font-medium">{company.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestJobs;
