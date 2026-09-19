"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MapPin, Search, TrendingUp } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { locations, popularSearches } from "@/lib/constants";

// Builds the /jobs URL, dropping empty filters so the jobs page shows everything.
export const buildJobsUrl = (title: string, location: string) => {
  const params = new URLSearchParams();
  if (title.trim()) params.set("title", title.trim());
  if (location && location !== "All Locations") params.set("location", location);
  const query = params.toString();
  return query ? `/jobs?${query}` : "/jobs";
};

const JobSearch = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("All Locations");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(buildJobsUrl(title, location));
  };

  return (
    <section className="relative z-10 -mt-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto rounded-2xl border bg-card shadow-xl p-4 md:p-6">
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="icon-style" />
            <Input
              placeholder="Job title, keyword or company..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="pl-10 h-12"
              aria-label="Job title or keyword"
            />
          </div>

          <div className="sm:col-span-4">
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger
                className="data-[size=default]:h-12 w-full"
                aria-label="Location"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <MapPin className="h-4 w-4 opacity-60 shrink-0" />
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" className="w-full h-12 gap-2">
              <Search size={18} />
              Search
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-2 mt-4 text-sm">
          <span className="flex items-center gap-1 opacity-70">
            <TrendingUp size={14} className="text-blue-600" />
            Popular:
          </span>
          {popularSearches.map((term) => (
            <Link
              key={term}
              href={buildJobsUrl(term, "All Locations")}
              className="px-3 py-1 rounded-full border bg-secondary/60 hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-950/40 transition-colors"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobSearch;
