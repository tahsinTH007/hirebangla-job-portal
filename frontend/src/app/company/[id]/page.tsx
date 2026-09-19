"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "@/components/loading/loading";
import { job_service, useAppData } from "@/app/context/AppContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Globe,
  MapPin,
  Briefcase,
  DollarSign,
  Users,
  Plus,
  Edit,
  Calendar,
  Clock,
  BadgeCheck,
  ExternalLink,
  Eye,
  EyeOff,
  Sparkles,
  UserCircle,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";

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
}

interface Company {
  company_id: number;
  name: string;
  description: string;
  website: string;
  logo: string;
  logo_public_id: string;
  recruiter_id: number;
  created_at: string;
  jobs?: Job[];
}

const CompanyDetailPage = () => {
  const router = useRouter();
  const { id } = useParams();
  const { user } = useAppData();
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [company, setCompany] = useState<Company | null>(null);
  const [isJobDialogOpen, setIsJobDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  // Job form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState<JobType>(JobType.FULL_TIME);
  const [opening, setOpening] = useState("");
  const [role, setRole] = useState("");
  const [workLocation, setWorkLocation] = useState<WorkLocation>(
    WorkLocation.ONSITE
  );

  const token = Cookies.get("token");

  const clearJobForm = () => {
    setTitle("");
    setDescription("");
    setSalary("");
    setLocation("");
    setJobType(JobType.FULL_TIME);
    setOpening("");
    setRole("");
    setWorkLocation(WorkLocation.ONSITE);
    setEditingJob(null);
  };

  const loadJobForEdit = (job: Job) => {
    setEditingJob(job);
    setTitle(job.title);
    setDescription(job.description);
    setSalary(job.salary ? job.salary.toString() : "");
    setLocation(job.location || "");
    setJobType(job.job_type);
    setOpening(job.opening.toString());
    setRole(job.role);
    setWorkLocation(job.work_location);
    setIsJobDialogOpen(true);
  };

  const fetchCompany = async () => {
    if (!id) return;

    try {
      setLoading(true);
      // Company details are public; the token only matters for recruiter actions.
      const res = await axios.get(`${job_service}/api/job/company/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setCompany(res.data);
    } catch (error) {
      console.error("Failed to fetch company:", error);
      toast.error("Failed to load company details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompany();
  }, [id]);

  const handleSubmitJob = async () => {
    if (!title || !description || !opening || !role) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setBtnLoading(true);

      const jobData = {
        title,
        description,
        salary: salary ? parseFloat(salary) : null,
        location: location || null,
        job_type: jobType,
        opening: parseInt(opening),
        role,
        work_location: workLocation,
        company_id: company?.company_id,
      };

      if (editingJob) {
        // Update existing job
        const { data } = await axios.put(
          `${job_service}/api/job/${editingJob.job_id}`,
          jobData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success(data.message || "Job updated successfully!");
      } else {
        // Create new job
        const { data } = await axios.post(
          `${job_service}/api/job/new`,
          jobData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success(data.message || "Job posted successfully!");
      }

      clearJobForm();
      setIsJobDialogOpen(false);
      fetchCompany();
    } catch (error: unknown) {
      let message = editingJob ? "Failed to update job" : "Failed to post job";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || error.message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setBtnLoading(false);
    }
  };

  const handleToggleJobStatus = async (job: Job) => {
    try {
      setBtnLoading(true);

      const jobData = {
        title: job.title,
        description: job.description,
        salary: job.salary,
        location: job.location,
        job_type: job.job_type,
        opening: job.opening,
        role: job.role,
        work_location: job.work_location,
        company_id: job.company_id,
        is_active: !job.is_active,
      };

      const { data } = await axios.put(
        `${job_service}/api/job/${job.job_id}`,
        jobData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        data.message ||
          `Job ${!job.is_active ? "activated" : "deactivated"} successfully!`
      );
      fetchCompany();
    } catch (error: unknown) {
      let message = "Failed to update job status";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || error.message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setBtnLoading(false);
    }
  };

  const formatJobType = (type: JobType) => {
    return type;
  };

  const formatWorkLocation = (location: WorkLocation) => {
    return location;
  };

  const formatSalary = (salary: number | null) => {
    if (!salary) return "Not specified";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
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

  const handleJobClick = (jobId: number) => {
    router.push(`/jobs/${jobId}`);
  };

  if (loading) {
    return <Loading />;
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Company not found</p>
      </div>
    );
  }

  const isRecruiterOwner = user && user.user_id === company.recruiter_id;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Company Header Card */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden">
          {/* Cover Image */}
          <div className="h-32 sm:h-40 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 relative">
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          <CardContent className="px-4 sm:px-8 pb-8 z-50">
            {/* Company Logo and Info */}
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end -mt-14 sm:-mt-18">
              <div className="shrink-0">
                <div className="w-24 h-24 sm:w-42 sm:h-42 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 p-1 shadow-xl">
                  <div className="w-full h-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden p-2">
                    {company.logo ? (
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Building2 className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left space-y-2 mb-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 justify-center sm:justify-start flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    {company.name}
                  </h1>
                  <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 w-fit mx-auto sm:mx-0">
                    <BadgeCheck size={14} className="mr-1" />
                    Verified
                  </Badge>
                </div>

                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline break-all"
                >
                  <Globe size={16} className="shrink-0" />
                  <span className="truncate max-w-xs sm:max-w-md">
                    {company.website}
                  </span>
                  <ExternalLink size={14} className="shrink-0" />
                </a>

                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 justify-center sm:justify-start">
                  <Calendar size={16} />
                  <span>Joined {formatDate(company.created_at)}</span>
                </div>
              </div>

              {isRecruiterOwner && (
                <Dialog
                  open={isJobDialogOpen}
                  onOpenChange={(open) => {
                    setIsJobDialogOpen(open);
                    if (!open) clearJobForm();
                  }}
                >
                  <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg">
                      <Plus size={18} className="mr-2" />
                      Post Job
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] sm:max-w-[700px] max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                    <DialogHeader>
                      <DialogTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                          <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        {editingJob ? "Edit Job" : "Post New Job"}
                      </DialogTitle>
                      <DialogDescription className="text-gray-600 dark:text-gray-400">
                        {editingJob
                          ? "Update the job details"
                          : "Fill in the details to post a new job opening"}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                      {/* Job Title */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="job-title"
                          className="text-gray-900 dark:text-white flex items-center gap-2"
                        >
                          <Sparkles
                            size={16}
                            className="text-blue-600 dark:text-blue-400"
                          />
                          Job Title *
                        </Label>
                        <Input
                          id="job-title"
                          placeholder="e.g., Senior Software Engineer"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                        />
                      </div>

                      {/* Role */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="role"
                          className="text-gray-900 dark:text-white flex items-center gap-2"
                        >
                          <UserCircle
                            size={16}
                            className="text-purple-600 dark:text-purple-400"
                          />
                          Role *
                        </Label>
                        <Input
                          id="role"
                          placeholder="e.g., Engineering, Design, Marketing"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                        />
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="description"
                          className="text-gray-900 dark:text-white flex items-center gap-2"
                        >
                          <FileText
                            size={16}
                            className="text-indigo-600 dark:text-indigo-400"
                          />
                          Job Description *
                        </Label>
                        <Textarea
                          id="description"
                          placeholder="Describe the job responsibilities, requirements, and qualifications..."
                          rows={5}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 resize-none"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {/* Job Type */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="job-type"
                            className="text-gray-900 dark:text-white flex items-center gap-2"
                          >
                            <Briefcase
                              size={16}
                              className="text-blue-600 dark:text-blue-400"
                            />
                            Job Type *
                          </Label>
                          <Select
                            value={jobType}
                            onValueChange={(value) =>
                              setJobType(value as JobType)
                            }
                          >
                            <SelectTrigger className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value={JobType.FULL_TIME}>
                                Full Time
                              </SelectItem>
                              <SelectItem value={JobType.PART_TIME}>
                                Part Time
                              </SelectItem>
                              <SelectItem value={JobType.CONTRACT}>
                                Contract
                              </SelectItem>
                              <SelectItem value={JobType.INTERNSHIP}>
                                Internship
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Work Location */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="work-location"
                            className="text-gray-900 dark:text-white flex items-center gap-2"
                          >
                            <Globe
                              size={16}
                              className="text-green-600 dark:text-green-400"
                            />
                            Work Location *
                          </Label>
                          <Select
                            value={workLocation}
                            onValueChange={(value) =>
                              setWorkLocation(value as WorkLocation)
                            }
                          >
                            <SelectTrigger className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value={WorkLocation.REMOTE}>
                                Remote
                              </SelectItem>
                              <SelectItem value={WorkLocation.ONSITE}>
                                On-site
                              </SelectItem>
                              <SelectItem value={WorkLocation.HYBRID}>
                                Hybrid
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {/* Location */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="location"
                            className="text-gray-900 dark:text-white flex items-center gap-2"
                          >
                            <MapPin
                              size={16}
                              className="text-red-600 dark:text-red-400"
                            />
                            Location
                          </Label>
                          <Input
                            id="location"
                            placeholder="e.g., Dhaka"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          />
                        </div>

                        {/* Salary */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="salary"
                            className="text-gray-900 dark:text-white flex items-center gap-2"
                          >
                            <DollarSign
                              size={16}
                              className="text-green-600 dark:text-green-400"
                            />
                            Salary (Tk)
                          </Label>
                          <Input
                            id="salary"
                            type="number"
                            placeholder="e.g., 120000"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                            className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          />
                        </div>
                      </div>

                      {/* Openings */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="openings"
                          className="text-gray-900 dark:text-white flex items-center gap-2"
                        >
                          <Users
                            size={16}
                            className="text-orange-600 dark:text-orange-400"
                          />
                          Number of Openings *
                        </Label>
                        <Input
                          id="openings"
                          type="number"
                          placeholder="e.g., 2"
                          value={opening}
                          onChange={(e) => setOpening(e.target.value)}
                          className="bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                        />
                      </div>
                    </div>

                    <DialogFooter className="flex-col sm:flex-row gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsJobDialogOpen(false);
                          clearJobForm();
                        }}
                        className="w-full sm:w-auto"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSubmitJob}
                        disabled={btnLoading}
                        className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                      >
                        {btnLoading ? (
                          <span className="flex items-center gap-2">
                            <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            {editingJob ? "Updating..." : "Posting..."}
                          </span>
                        ) : editingJob ? (
                          "Update Job"
                        ) : (
                          "Post Job"
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {/* Company Description */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                About Company
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {company.description}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Jobs Section */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          <CardHeader className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-linear-to-br from-blue-500 to-indigo-500">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl sm:text-2xl text-gray-900 dark:text-white">
                    Job Openings
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {company.jobs?.length || 0} positions available
                  </CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-4 sm:p-6">
            {company.jobs && company.jobs.length > 0 ? (
              <div className="space-y-4">
                {company.jobs.map((job) => (
                  <div
                    key={job.job_id}
                    className={`group relative overflow-hidden bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all ${
                      !job.is_active ? "opacity-60" : ""
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-blue-400/10 to-indigo-400/10 dark:from-blue-600/10 dark:to-indigo-600/10 rounded-bl-full blur-xl" />

                    <div className="relative space-y-4">
                      {/* Job Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                              {job.title}
                            </h3>
                            {!job.is_active && (
                              <Badge
                                variant="secondary"
                                className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                              >
                                <EyeOff size={12} className="mr-1" />
                                Inactive
                              </Badge>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Badge
                              variant="secondary"
                              className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                            >
                              {formatJobType(job.job_type)}
                            </Badge>
                            <Badge
                              variant="secondary"
                              className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
                            >
                              {formatWorkLocation(job.work_location)}
                            </Badge>
                            {job.is_active && (
                              <Badge
                                variant="secondary"
                                className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                              >
                                Active
                              </Badge>
                            )}
                          </div>
                        </div>

                        {isRecruiterOwner && (
                          <div className="flex gap-2 items-start">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => loadJobForEdit(job)}
                              disabled={btnLoading}
                              className="shrink-0 h-9 w-9"
                            >
                              <Edit size={16} />
                            </Button>
                            <div className="flex items-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg">
                              <Switch
                                checked={job.is_active}
                                onCheckedChange={() =>
                                  handleToggleJobStatus(job)
                                }
                                disabled={btnLoading}
                              />
                              <span className="text-xs text-gray-600 dark:text-gray-400">
                                {job.is_active ? (
                                  <Eye size={16} />
                                ) : (
                                  <EyeOff size={16} />
                                )}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Job Details */}
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {job.description}
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-3">
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <Building2
                            size={16}
                            className="text-indigo-600 dark:text-indigo-400 shrink-0"
                          />
                          <span className="truncate">{job.role}</span>
                        </div>
                        {job.location && (
                          <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <MapPin
                              size={16}
                              className="text-blue-600 dark:text-blue-400 shrink-0"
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
                            {formatDate(job.created_at)}
                          </span>
                        </div>
                      </div>

                      <Button
                        onClick={() => handleJobClick(job.job_id)}
                        className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 mb-4">
                  <Briefcase className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                  No job openings yet
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  {isRecruiterOwner
                    ? "Start posting jobs to attract talented candidates"
                    : "Check back later for new opportunities"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CompanyDetailPage;
