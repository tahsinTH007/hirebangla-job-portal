"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import axios from "axios";
import {
  job_service,
  useAppData,
  user_service,
} from "@/app/context/AppContext";
import toast from "react-hot-toast";
import Loading from "@/components/loading/loading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Users,
  Clock,
  Building2,
  Globe,
  Calendar,
  CheckCircle2,
  Send,
  FileText,
  ArrowLeft,
  Share2,
  Bookmark,
  ExternalLink,
  UserCheck,
  XCircle,
  AlertCircle,
  Crown,
  AlertTriangle,
  Mail,
  Download,
  MoreVertical,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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

interface Company {
  company_id: number;
  name: string;
  description: string;
  website: string;
  logo: string;
  recruiter_id: number;
}

interface Job {
  job_id: number;
  title: string;
  description: string;
  salary: number | null;
  location: string | null;
  job_type: JobType;
  opening: number;
  role: string;
  work_location: WorkLocation;
  company_id: number;
  posted_by_recruiter_id: number;
  created_at: string;
  is_active: boolean;
  company?: Company;
}

const JobDetailPage = () => {
  const { jobId } = useParams();
  const router = useRouter();
  const { user } = useAppData();

  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [applications, setApplications] = useState<Application[]>([]);
  const [userApplications, setUserApplications] = useState<Application[]>([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [updatingApplicationId, setUpdatingApplicationId] = useState<
    number | null
  >(null);

  const token = Cookies.get("token");

  const fetchJob = async () => {
    if (!jobId) return;

    try {
      setLoading(true);
      // Job details are public; the token only matters for applying / recruiter actions.
      const { data } = await axios.get(`${job_service}/api/job/${jobId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setJob(data);
    } catch (error) {
      console.error("Failed to fetch job:", error);
      toast.error("Failed to load job details");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserApplications = async () => {
    if (!token || !user || user.role !== "jobseeker") return;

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
      setUserApplications(data);
    } catch (error) {
      console.error("Failed to fetch user applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecruiterApplications = async () => {
    if (!token || !jobId || !user || user.role !== "recruiter") return;

    try {
      setLoading(true);
      setLoadingApplications(true);

      if (job && job.posted_by_recruiter_id === user.user_id) {
        const { data } = await axios.get(
          `${job_service}/api/job/application/${job.job_id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setApplications(data);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 403) {
          console.log("Not authorized to view applications");
        } else {
          console.error("Failed to fetch applications:", error);
        }
      }
    } finally {
      setLoading(false);
      setLoadingApplications(false);
    }
  };

  const handleUpdateApplicationStatus = async (
    applicationId: number,
    newStatus: ApplicationStatus
  ) => {
    try {
      setUpdatingApplicationId(applicationId);

      const { data } = await axios.put(
        `${job_service}/api/job/application/update/${applicationId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(`Application ${newStatus.toLowerCase()} successfully!`);

      // Refresh applications list
      await fetchRecruiterApplications();
    } catch (error) {
      console.error("Failed to update application:", error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to update application status"
        );
      } else {
        toast.error("Failed to update application status");
      }
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [jobId]);

  useEffect(() => {
    if (job && user) {
      if (user.role === "jobseeker") {
        fetchUserApplications();
      } else if (user.role === "recruiter") {
        fetchRecruiterApplications();
      }
    }
  }, [job, user]);

  const handleApply = async () => {
    if (!user?.resume) {
      toast.error(
        "You need to add your resume in your profile to apply for this job."
      );
      router.push("/profile");
      return;
    }

    if (!coverLetter.trim()) {
      toast.error("Please write a cover letter");
      return;
    }

    try {
      setBtnLoading(true);

      const applicationData = {
        job_id: job?.job_id,
      };

      const { data } = await axios.post(
        `${user_service}/api/user/apply/job`,
        applicationData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(data.message || "Applied for job successfully!");
      setCoverLetter("");
      setIsApplyDialogOpen(false);

      // Refresh user applications
      fetchUserApplications();
    } catch (error: unknown) {
      let message = "Failed to submit application";
      if (axios.isAxiosError(error)) {
        const errorMsg = error.response?.data?.message || error.message;
        message = errorMsg;

        // Handle specific error codes
        if (error.response?.status === 409) {
          message = "You have already applied for this job.";
        } else if (
          error.response?.status === 404 &&
          errorMsg.includes("not active")
        ) {
          message = "This job is no longer accepting applications.";
        }
      } else if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setBtnLoading(false);
    }
  };

  const formatSalary = (salary: number | null) => {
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
      month: "long",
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

  const checkSubscriptionStatus = () => {
    if (!user?.subscription) return false;
    const now = Date.now();
    const subtime = new Date(user.subscription).getTime();
    return subtime > now;
  };

  if (loading) {
    return <Loading />;
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Job not found</p>
      </div>
    );
  }

  const isJobSeeker = user && user.role === "jobseeker";
  const isRecruiter = user && user.role === "recruiter";
  const isJobOwner = isRecruiter && job.posted_by_recruiter_id === user.user_id;
  const userApplication = userApplications.find(
    (app) => app.job_id === parseInt(jobId as string)
  );
  const hasApplied = !!userApplication;
  const hasResume = user?.resume;
  const isSubscribed = checkSubscriptionStatus();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Jobs
        </Button>

        {/* Job Inactive Alert */}
        {!job.is_active && (
          <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertDescription className="text-amber-800 dark:text-amber-200">
              This job is no longer accepting applications.
            </AlertDescription>
          </Alert>
        )}

        {/* No Resume Alert for Job Seekers */}
        {isJobSeeker && !hasResume && !hasApplied && (
          <Alert className="border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800">
            <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
            <AlertDescription className="text-red-800 dark:text-red-200">
              You need to add your resume in your profile to apply for jobs.{" "}
              <button
                onClick={() => router.push("/profile")}
                className="underline font-semibold hover:text-red-900 dark:hover:text-red-100"
              >
                Add Resume
              </button>
            </AlertDescription>
          </Alert>
        )}

        {/* Application Status Alert for Job Seekers */}
        {isJobSeeker && hasApplied && userApplication && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30">
                  <AlertCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Application Status
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-gray-700 dark:text-gray-300">
                      You applied on {formatDate(userApplication.applied_at)}
                    </span>
                    {getStatusBadge(userApplication.status)}
                    {userApplication.subscribed && (
                      <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                        <Crown size={14} className="mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                  {userApplication.status === "Submitted" && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Your application is being reviewed by the employer.
                      {userApplication.subscribed &&
                        " As a premium member, you'll receive priority email notifications of any updates."}
                      {!userApplication.subscribed &&
                        " You'll be notified via email of any updates."}
                    </p>
                  )}
                  {userApplication.status === "Hired" && (
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Congratulations! You&apos;ve been selected for this
                      position. Check your email for next steps.
                    </p>
                  )}
                  {userApplication.status === "Rejected" && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Thank you for your interest. Keep exploring other
                      opportunities!
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Job Header Card */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Company Logo */}
              <div className="shrink-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-500 p-1 shadow-xl">
                  <div className="w-full h-full rounded-2xl bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden p-3">
                    {job.company?.logo ? (
                      <img
                        src={job.company.logo}
                        alt={job.company.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Building2 className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Job Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    {job.title}
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">
                    {job.company?.name || "Company Name"}
                  </p>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  >
                    <Briefcase size={14} className="mr-1" />
                    {job.job_type}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                  >
                    <Globe size={14} className="mr-1" />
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
                      <CheckCircle2 size={14} className="mr-1" />
                      Actively Hiring
                    </Badge>
                  )}
                </div>

                {/* Job Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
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
                    <span className="truncate">{formatSalary(job.salary)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Users
                      size={16}
                      className="text-purple-600 dark:text-purple-400 shrink-0"
                    />
                    <span>{job.opening} openings</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Calendar
                      size={16}
                      className="text-orange-600 dark:text-orange-400 shrink-0"
                    />
                    <span className="truncate">
                      {formatDate(job.created_at)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {isJobSeeker && !hasApplied && job.is_active && (
                    <Dialog
                      open={isApplyDialogOpen}
                      onOpenChange={setIsApplyDialogOpen}
                    >
                      <DialogTrigger asChild>
                        <Button
                          className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                          disabled={!hasResume}
                        >
                          <Send size={18} className="mr-2" />
                          Easy Apply
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-[95vw] sm:max-w-[600px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                        <DialogHeader>
                          <DialogTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                              <Send className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            Apply for {job.title}
                          </DialogTitle>
                          <DialogDescription className="text-gray-600 dark:text-gray-400">
                            Submit your application with a personalized cover
                            letter
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 py-4">
                          {/* Subscription Info */}
                          {isSubscribed && (
                            <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
                              <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                                <Crown size={16} />
                                <span className="font-medium">
                                  Premium Application - You&apos;ll receive
                                  priority email notifications
                                </span>
                              </div>
                            </div>
                          )}

                          <div className="space-y-2">
                            <Label
                              htmlFor="cover-letter"
                              className="text-gray-900 dark:text-white flex items-center gap-2"
                            >
                              <FileText
                                size={16}
                                className="text-blue-600 dark:text-blue-400"
                              />
                              Cover Letter *
                            </Label>
                            <Textarea
                              id="cover-letter"
                              placeholder="Tell the employer why you're a great fit for this role..."
                              rows={8}
                              value={coverLetter}
                              onChange={(e) => setCoverLetter(e.target.value)}
                              className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 resize-none"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Your resume will be automatically attached from
                              your profile
                            </p>
                          </div>
                        </div>

                        <DialogFooter className="flex-col sm:flex-row gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setIsApplyDialogOpen(false);
                              setCoverLetter("");
                            }}
                            className="w-full sm:w-auto"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={handleApply}
                            disabled={btnLoading}
                            className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                          >
                            {btnLoading ? (
                              <span className="flex items-center gap-2">
                                <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                Submitting...
                              </span>
                            ) : (
                              "Submit Application"
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  )}

                  {isJobOwner && (
                    <div
                      className="flex md:flex-row items-center gap-4 p-4 rounded-xl 
                  bg-blue-50 dark:bg-blue-900/30 
                  border border-blue-200 dark:border-blue-800"
                    >
                      <div className="p-3 rounded-full bg-blue-600 text-white">
                        <Users size={20} />
                      </div>

                      <div
                        className="flex-col md:flex-row items-center gap-2"
                      >
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Total Applications
                        </p>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {applications.length}
                        </p>
                      </div>
                    </div>
                  )}

                  {!isRecruiter && (
                    <>
                      <Button variant="outline" className="gap-2">
                        <Bookmark size={18} />
                        Save Job
                      </Button>
                      <Button variant="outline" className="gap-2">
                        <Share2 size={18} />
                        Share
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recruiter Applications Summary */}
        {isJobOwner && applications.length > 0 && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700 pt-4">
              <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Applications Summary
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Quick overview of applications for this job
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                  <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                    {applications.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Total Applications
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">
                    {
                      applications.filter((app) => app.status === "Submitted")
                        .length
                    }
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Under Review
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                  <div className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {
                      applications.filter((app) => app.status === "Hired")
                        .length
                    }
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Hired
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                  <div className="text-2xl font-bold text-red-700 dark:text-red-300">
                    {
                      applications.filter((app) => app.status === "Rejected")
                        .length
                    }
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Rejected
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                  <Crown size={16} />
                  <span className="font-medium">
                    {applications.filter((app) => app.subscribed).length}{" "}
                    premium applicants
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    (priority email notifications)
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Applications Table for Recruiters */}
        {isJobOwner && applications.length > 0 && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700 pt-4">
              <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Recent Applications
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Review and manage applications (showing last 10)
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-gray-200 dark:border-gray-700">
                      <TableHead className="text-gray-900 dark:text-white font-semibold">
                        Applicant
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-white font-semibold">
                        Applied Date
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-white font-semibold">
                        Status
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-white font-semibold">
                        Type
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-white font-semibold text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applications.slice(0, 10).map((app) => (
                      <TableRow
                        key={app.application_id}
                        className="border-gray-200 dark:border-gray-700"
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30">
                              <Mail
                                size={16}
                                className="text-blue-600 dark:text-blue-400"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {app.applicant_email}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                ID: {app.applicant_id}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-700 dark:text-gray-300">
                          {formatDate(app.applied_at)}
                        </TableCell>
                        <TableCell>{getStatusBadge(app.status)}</TableCell>
                        <TableCell>
                          {app.subscribed ? (
                            <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                              <Crown size={12} className="mr-1" />
                              Premium
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-gray-600 dark:text-gray-400"
                            >
                              Standard
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(app.resume, "_blank")}
                              className="gap-1"
                            >
                              <Download size={14} />
                              Resume
                            </Button>

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={
                                    updatingApplicationId === app.application_id
                                  }
                                >
                                  {updatingApplicationId ===
                                  app.application_id ? (
                                    <div className="h-4 w-4 border-2 border-gray-400 border-t-gray-900 dark:border-gray-600 dark:border-t-white rounded-full animate-spin" />
                                  ) : (
                                    <MoreVertical size={14} />
                                  )}
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuLabel>
                                  Update Status
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateApplicationStatus(
                                      app.application_id,
                                      "Hired"
                                    )
                                  }
                                  disabled={app.status === "Hired"}
                                  className="text-green-600 dark:text-green-400 focus:text-green-600 dark:focus:text-green-400"
                                >
                                  <UserCheck size={16} className="mr-2" />
                                  Mark as Hired
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateApplicationStatus(
                                      app.application_id,
                                      "Rejected"
                                    )
                                  }
                                  disabled={app.status === "Rejected"}
                                  className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                                >
                                  <XCircle size={16} className="mr-2" />
                                  Mark as Rejected
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateApplicationStatus(
                                      app.application_id,
                                      "Submitted"
                                    )
                                  }
                                  disabled={app.status === "Submitted"}
                                  className="text-blue-600 dark:text-blue-400 focus:text-blue-600 dark:focus:text-blue-400"
                                >
                                  <Clock size={16} className="mr-2" />
                                  Mark as Under Review
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {applications.length > 10 && (
                <div className="mt-4 text-center">
                  <Button
                    variant="outline"
                    onClick={() =>
                      router.push(`/recruiter/applications/${jobId}`)
                    }
                  >
                    View All {applications.length} Applications
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Job Description */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700 pt-4">
            <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Job Description
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Company Information */}
        {job.company && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                About {job.company.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 sm:p-8">
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {job.company.description}
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Globe size={16} />
                    Visit Website
                    <ExternalLink size={14} />
                  </a>

                  <Button
                    variant="outline"
                    onClick={() => router.push(`/company/${job.company_id}`)}
                    className="gap-2"
                  >
                    <Building2 size={16} />
                    View Company Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default JobDetailPage;
