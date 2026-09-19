"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { job_service } from "../context/AppContext";
import toast from "react-hot-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Users,
  Clock,
  Building2,
  Search,
  Filter,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Globe,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Job } from "@/lib/types";
import { locations } from "@/lib/constants";
import { formatRelativeDate, formatSalary } from "@/lib/utils";
import Loading from "@/components/loading/loading";

enum JobType {
  FULL_TIME = "Full-time",
  PART_TIME = "Part-time",
  CONTRACT = "Contract",
  INTERNSHIP = "Internship",
}

enum WorkLocation {
  REMOTE = "Remote",
  ONSITE = "On-site",
  HYBRID = "Hybrid",
}

const JobPageContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Filters pre-filled from the home page search (/jobs?title=...&location=...)
  const paramTitle = searchParams.get("title") ?? "";
  const paramLocation = searchParams.get("location") ?? "";
  const initialLocation = locations.includes(paramLocation)
    ? paramLocation
    : "All Locations";

  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState(paramTitle);
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [selectedJobType, setSelectedJobType] = useState("All Types");
  const [selectedWorkLocation, setSelectedWorkLocation] = useState("All");

  const token = Cookies.get("token");
  const searchRef = useRef<HTMLInputElement>(null);

  const fetchJobs = async (
    searchTitle: string = title,
    searchLocation: string = selectedLocation
  ) => {
    setLoading(true);
    try {
      const locationParam =
        searchLocation === "All Locations" ? "" : searchLocation;
      const { data } = await axios.get(
        `${job_service}/api/job/all?title=${searchTitle}&location=${locationParam}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setJobs(data);
      setFilteredJobs(data);
    } catch (error: unknown) {
      let message = "Failed to Get All jobs";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || error.message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Re-run the search whenever the URL params change (e.g. a category link
  // clicked on the home page while this page is already mounted).
  useEffect(() => {
    setTitle(paramTitle);
    setSelectedLocation(initialLocation);
    fetchJobs(paramTitle, initialLocation);
  }, [paramTitle, initialLocation]);

  useEffect(() => {
    filterJobs();
  }, [jobs, selectedJobType, selectedWorkLocation]);

  const filterJobs = () => {
    let filtered = [...jobs];

    if (selectedJobType !== "All Types") {
      filtered = filtered.filter((job) => job.job_type === selectedJobType);
    }

    if (selectedWorkLocation !== "All") {
      filtered = filtered.filter(
        (job) => job.work_location === selectedWorkLocation
      );
    }

    setFilteredJobs(filtered);
  };

  const handleSearch = () => {
    fetchJobs();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleJobClick = (jobId: number) => {
    router.push(`/jobs/${jobId}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden ">
          <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700 pt-6 pb-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 shadow-lg">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    Find Your Dream Job
                  </CardTitle>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Discover opportunities that match your skills and ambitions
                  </p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                  <Input
                    ref={searchRef}
                    placeholder="Search by job title, keywords..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pl-10 h-12 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                  />
                </div>

                <div className="sm:col-span-4">
                  <Select
                    value={selectedLocation}
                    onValueChange={setSelectedLocation}
                  >
                    <SelectTrigger className="h-12 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700">
                      <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                      <SelectValue />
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
                  <Button
                    onClick={handleSearch}
                    disabled={loading}
                    className="w-full h-12 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                  >
                    {loading ? (
                      <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Search className="h-5 w-5 sm:mr-2" />
                        <span className="hidden sm:inline">Search</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                    Filters:
                  </span>
                </div>

                <Select
                  value={selectedJobType}
                  onValueChange={setSelectedJobType}
                >
                  <SelectTrigger className="w-auto h-8 text-xs border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Types">All Types</SelectItem>
                    <SelectItem value={JobType.FULL_TIME}>Full-time</SelectItem>
                    <SelectItem value={JobType.PART_TIME}>Part-time</SelectItem>
                    <SelectItem value={JobType.CONTRACT}>Contract</SelectItem>
                    <SelectItem value={JobType.INTERNSHIP}>
                      Internship
                    </SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={selectedWorkLocation}
                  onValueChange={setSelectedWorkLocation}
                >
                  <SelectTrigger className="w-auto h-8 text-xs border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Work Locations</SelectItem>
                    <SelectItem value={WorkLocation.REMOTE}>Remote</SelectItem>
                    <SelectItem value={WorkLocation.ONSITE}>On-site</SelectItem>
                    <SelectItem value={WorkLocation.HYBRID}>Hybrid</SelectItem>
                  </SelectContent>
                </Select>

                <Badge
                  variant="secondary"
                  className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                >
                  <TrendingUp size={12} className="mr-1" />
                  {filteredJobs.length} Jobs Found
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Job Listings */}
        <div className="grid gap-4">
          {loading ? (
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-12">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-600 dark:text-gray-400">
                  Loading amazing opportunities...
                </p>
              </div>
            </Card>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Card
                key={job.job_id}
                className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Company Logo */}
                    <div className="shrink-0">
                      <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 p-0.5 shadow-lg">
                        <div className="h-full w-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden p-2">
                          {job.company_logo ? (
                            <Link href={`/company/${job.company_id}`}>
                              <img
                                src={job.company_logo}
                                alt={job.company_name}
                                className="w-full h-full object-contain"
                              />
                            </Link>
                          ) : (
                            <Building2 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="flex-1 space-y-3">
                      {/* Title and Company */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {job.company_name || "Company Name"}
                        </p>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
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
                          <Globe size={12} className="mr-1" />
                          {job.work_location}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
                        >
                          {job.role}
                        </Badge>
                        {job.is_active && (
                          <Badge
                            variant="secondary"
                            className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                          >
                            <CheckCircle2 size={12} className="mr-1" />
                            Actively Hiring
                          </Badge>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {job.description}
                      </p>

                      {/* Job Info Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {job.location && (
                          <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <MapPin
                              size={16}
                              className="text-red-600 dark:text-red-400 shrink-0"
                            />
                            <span className="truncate">{job.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <DollarSign
                            size={16}
                            className="text-green-600 dark:text-green-400 shrink-0"
                          />
                          <span className="truncate">
                            {formatSalary(job.salary)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <Users
                            size={16}
                            className="text-purple-600 dark:text-purple-400 shrink-0"
                          />
                          <span>{job.opening} openings</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <Clock
                            size={16}
                            className="text-orange-600 dark:text-orange-400 shrink-0"
                          />
                          <span className="truncate">
                            {formatRelativeDate(job.created_at)}
                          </span>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-2">
                        {" "}
                        <Button
                          variant="ghost"
                          onClick={() => handleJobClick(job.job_id)}
                          className="h-9 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 group/btn"
                        >
                          View Details
                          <ArrowRight
                            size={16}
                            className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                          />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
              <CardContent className="p-12">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30">
                    <Sparkles className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    No Jobs Found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    We couldn&apos;t find any jobs matching your criteria. Try
                    adjusting your filters or search terms.
                  </p>
                  <Button
                    onClick={() => {
                      setTitle("");
                      setSelectedLocation("All Locations");
                      setSelectedJobType("All Types");
                      setSelectedWorkLocation("All");
                      fetchJobs("", "All Locations");
                    }}
                    className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                  >
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

// useSearchParams needs a Suspense boundary so the page can still be prerendered.
const JobPage = () => (
  <Suspense fallback={<Loading />}>
    <JobPageContent />
  </Suspense>
);

export default JobPage;
