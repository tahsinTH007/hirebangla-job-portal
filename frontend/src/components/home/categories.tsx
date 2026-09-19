import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Headset,
  Landmark,
  LayoutGrid,
  Megaphone,
  PenTool,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Job } from "@/lib/types";
import SectionHeading from "./section-heading";
import { buildJobsUrl } from "./job-search";

const categories = [
  {
    icon: Code2,
    title: "Software Development",
    keyword: "Developer",
    description: "Frontend, backend, mobile & full-stack",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    icon: PenTool,
    title: "Design & Creative",
    keyword: "Designer",
    description: "UI/UX, graphic & product design",
    color:
      "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    keyword: "Marketing",
    description: "Digital, content & brand marketing",
    color:
      "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  },
  {
    icon: ShoppingBag,
    title: "Sales & Business",
    keyword: "Sales",
    description: "Sales, partnerships & business development",
    color:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  {
    icon: Landmark,
    title: "Finance & Accounting",
    keyword: "Account",
    description: "Accounting, audit & financial analysis",
    color:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    keyword: "Data",
    description: "Data analysis, BI & data engineering",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    icon: Headset,
    title: "Customer Support",
    keyword: "Support",
    description: "Customer service & success roles",
    color:
      "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
  },
  {
    icon: Users,
    title: "HR & Operations",
    keyword: "Manager",
    description: "People, admin & operations management",
    color:
      "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  },
];

interface CategoriesProps {
  jobs: Job[];
}

const Categories = ({ jobs }: CategoriesProps) => {
  // Live count of open roles per category, matched on the job title or role.
  const countFor = (keyword: string) => {
    const needle = keyword.toLowerCase();
    return jobs.filter(
      (job) =>
        job.title?.toLowerCase().includes(needle) ||
        job.role?.toLowerCase().includes(needle)
    ).length;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
      <SectionHeading
        icon={LayoutGrid}
        badge="Browse by Category"
        title="Explore Jobs by Category"
        description="Jump straight to the roles that match your expertise across the most in-demand industries in Bangladesh."
        className="mb-12"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((category) => {
          const count = countFor(category.keyword);
          return (
            <Link
              key={category.title}
              href={buildJobsUrl(category.keyword, "All Locations")}
              className="group flex flex-col p-6 rounded-2xl border bg-card shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${category.color}`}
              >
                <category.icon size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {category.title}
              </h3>
              <p className="text-sm opacity-70 mb-4">{category.description}</p>
              <div className="mt-auto flex items-center justify-between text-sm">
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  {count > 0
                    ? `${count} open ${count === 1 ? "role" : "roles"}`
                    : "Explore roles"}
                </span>
                <ArrowRight
                  size={16}
                  className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;
