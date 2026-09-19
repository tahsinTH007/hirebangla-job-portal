"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import axios from "axios";
import { user_service, useAppData } from "@/app/context/AppContext";
import toast from "react-hot-toast";
import Loading from "@/components/loading/loading";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Clock,
  Building2,
  Calendar,
  UserCheck,
  XCircle,
  Crown,
  Search,
  Filter,
  ExternalLink,
  FileText,
  TrendingUp,
  AlertCircle,
  Inbox,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

type ApplicationStatus = "Submitted" | "Rejected" | "Hired";

interface Application {
  application_id: number;
  job_id: number;
  applicant_id: number;
  applicant_email: string;
  status: ApplicationStatus;
  resume: string;
  applied_at: string;
  subscribed: boolean;
  cover_letter?: string;
  job_title?: string;
  job_salary?: number;
  job_location?: string;
}

const MyApplicationsPage = () => {
  const router = useRouter();
  const { user } = useAppData();

  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<Application[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<
    Application[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const token = Cookies.get("token");

  const fetchApplications = async () => {
    if (!token || !user || user.role !== "jobseeker") {
      router.push("/");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.get(
        `${user_service}/api/user/application/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setApplications(data);
      setFilteredApplications(data);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
      toast.error("Failed to load your applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    let filtered = applications;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (app) =>
          app.job_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          app.job_location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((app) => app.status === statusFilter);
    }

    setFilteredApplications(filtered);
  }, [searchQuery, statusFilter, applications]);

  const formatSalary = (salary: number | null | undefined) => {
    if (!salary) return "Negotiable";
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      minimumFractionDigits: 0,
    }).format(salary);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case "Submitted":
        return (
          <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            <Clock size={14} className="mr-1" />
            Under Review
          </Badge>
        );
      case "Hired":
        return (
          <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
            <UserCheck size={14} className="mr-1" />
            Hired
          </Badge>
        );
      case "Rejected":
        return (
          <Badge className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300">
            <XCircle size={14} className="mr-1" />
            Not Selected
          </Badge>
        );
    }
  };

  const getStatusStats = () => {
    return {
      total: applications.length,
      submitted: applications.filter((app) => app.status === "Submitted")
        .length,
      hired: applications.filter((app) => app.status === "Hired").length,
      rejected: applications.filter((app) => app.status === "Rejected").length,
    };
  };

  if (loading) {
    return <Loading />;
  }

  const stats = getStatusStats();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 py-8 px-24">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              My Applications
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Track and manage all your job applications
            </p>
          </div>
          <Button
            onClick={() => router.push("/jobs")}
            className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
          >
            <Search size={18} className="mr-2" />
            Browse Jobs
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.total}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Total Applied
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                  <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.submitted}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Under Review
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                  <UserCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.hired}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Hired
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.rejected}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Not Selected
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search by job title or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="text-gray-400 h-5 w-5" />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px] bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Applications</SelectItem>
                    <SelectItem value="Submitted">Under Review</SelectItem>
                    <SelectItem value="Hired">Hired</SelectItem>
                    <SelectItem value="Rejected">Not Selected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Message for Hired Applications */}
        {stats.hired > 0 && (
          <Alert className="border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-800">
            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              Congratulations! You have {stats.hired} successful application
              {stats.hired > 1 ? "s" : ""}. Check your email for next steps.
            </AlertDescription>
          </Alert>
        )}

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                  <Inbox className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {searchQuery || statusFilter !== "all"
                    ? "No applications found"
                    : "No applications yet"}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchQuery || statusFilter !== "all"
                    ? "Try adjusting your filters to see more results"
                    : "Start applying to jobs and track your applications here"}
                </p>
                {!searchQuery && statusFilter === "all" && (
                  <Button
                    onClick={() => router.push("/jobs")}
                    className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                  >
                    <Search size={18} className="mr-2" />
                    Explore Jobs
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredApplications.map((application) => (
              <Card
                key={application.application_id}
                className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl hover:shadow-2xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Job Icon */}
                    <div className="shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 p-1 shadow-lg">
                        <div className="w-full h-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center">
                          <Building2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                        </div>
                      </div>
                    </div>

                    {/* Job Info */}
                    <div className="flex-1 space-y-3">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {application.job_title || "Job Title"}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {getStatusBadge(application.status)}
                            {application.subscribed && (
                              <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                                <Crown size={14} className="mr-1" />
                                Premium
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Job Details */}
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                          {application.job_location && (
                            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                              <MapPin
                                size={16}
                                className="text-red-600 dark:text-red-400 shrink-0"
                              />
                              <span>{application.job_location}</span>
                            </div>
                          )}
                          {application.job_salary && (
                            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                              <DollarSign
                                size={16}
                                className="text-green-600 dark:text-green-400 shrink-0"
                              />
                              <span>
                                {formatSalary(application.job_salary)}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                            <Calendar
                              size={16}
                              className="text-orange-600 dark:text-orange-400 shrink-0"
                            />
                            <span>
                              Applied on {formatDate(application.applied_at)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Status Description */}
                      <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 mt-0.5 shrink-0" />
                          <div className="text-sm">
                            {application.status === "Submitted" && (
                              <p className="text-gray-700 dark:text-gray-300">
                                Your application is being reviewed by the
                                employer.
                                {application.subscribed &&
                                  " As a premium member, you'll receive priority email notifications."}
                              </p>
                            )}
                            {application.status === "Hired" && (
                              <p className="text-green-700 dark:text-green-300">
                                Congratulations! You&apos;ve been selected for
                                this position. Check your email for next steps.
                              </p>
                            )}
                            {application.status === "Rejected" && (
                              <p className="text-gray-700 dark:text-gray-300">
                                Thank you for your interest. Keep exploring
                                other opportunities and don&apos;t give up!
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3 pt-2">
                        <Button
                          onClick={() =>
                            router.push(`/jobs/${application.job_id}`)
                          }
                          className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          View Job Details
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() =>
                            window.open(application.resume, "_blank")
                          }
                        >
                          <FileText size={16} className="mr-2" />
                          View Resume
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Results Count */}
        {filteredApplications.length > 0 && (
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredApplications.length} of {applications.length}{" "}
            applications
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplicationsPage;
