"use client";

import { job_service, useAppData } from "@/app/context/AppContext";
import React, { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "@/components/loading/loading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Plus,
  Globe,
  Trash2,
  ImageIcon,
  CheckCircle2,
  Sparkles,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Company } from "@/lib/types";
import Link from "next/link";

const CompanyPage = () => {
  const { loading } = useAppData();

  const addRef = useRef<HTMLButtonElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [btnLoading, setBtnLoading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const token = Cookies.get("token");

  const clearData = () => {
    setName("");
    setDescription("");
    setWebsite("");
    setLogo(null);
    setLogoPreview("");
  };

  const handleLogoSelect = () => {
    fileInputRef.current?.click();
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }
      setLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fetchCompanies = async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${job_service}/api/job/company/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCompanies(res.data);
    } catch (error) {
      console.error("Failed to fetch companies:", error);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const addCompany = async () => {
    if (!name || !description || !website || !logo) {
      toast.error("Please provide all details");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("website", website);
    formData.append("file", logo);

    try {
      setBtnLoading(true);

      const { data } = await axios.post(
        `${job_service}/api/job/company/new`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(data.message);
      clearData();
      setIsDialogOpen(false);
      fetchCompanies();
    } catch (error: unknown) {
      let message = "Failed to add company";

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

  const deleteCompany = async (id: string) => {
    if (!confirm("Are you sure you want to delete this company?")) {
      return;
    }

    try {
      setBtnLoading(true);

      const { data } = await axios.delete(
        `${job_service}/api/job/company/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(data.message);
      fetchCompanies();
    } catch (error: unknown) {
      let message = "Delete failed";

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

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="max-w-5xl mx-auto pb-6">
      <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden">
        {/* Header Section */}
        <CardHeader className="space-y-4 py-6 bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="p-3 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 shadow-lg shrink-0">
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  My Companies
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage your registered companies
                </CardDescription>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>{companies.length}/3 Companies</span>
              </div>

              {companies.length < 3 && (
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      ref={addRef}
                      className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                    >
                      <Plus size={18} className="sm:mr-2" />
                      <span>Add Company</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                    <DialogHeader>
                      <DialogTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                          <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        Add New Company
                      </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4 sm:space-y-5 py-4">
                      {/* Logo Upload */}
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                          <ImageIcon
                            size={16}
                            className="text-blue-600 dark:text-blue-400"
                          />
                          Company Logo
                        </Label>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                          <div
                            onClick={handleLogoSelect}
                            className="h-24 w-24 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 flex items-center justify-center cursor-pointer transition-all bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 overflow-hidden"
                          >
                            {logoPreview ? (
                              <img
                                src={logoPreview}
                                alt="Logo preview"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <ImageIcon
                                size={32}
                                className="text-gray-400 dark:text-gray-500"
                              />
                            )}
                          </div>
                          <div className="flex-1 w-full text-center sm:text-left">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={handleLogoSelect}
                              className="mb-2 w-full sm:w-auto"
                            >
                              Choose Image
                            </Button>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              PNG, JPG or GIF (max. 2MB)
                            </p>
                          </div>
                          <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleLogoChange}
                          />
                        </div>
                      </div>

                      {/* Company Name */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="company-name"
                          className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                          <Sparkles
                            size={16}
                            className="text-blue-600 dark:text-blue-400"
                          />
                          Company Name
                        </Label>
                        <Input
                          id="company-name"
                          type="text"
                          placeholder="e.g., TechCorp Solutions"
                          className="h-11 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      {/* Website */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="website"
                          className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                          <Globe
                            size={16}
                            className="text-indigo-600 dark:text-indigo-400"
                          />
                          Website URL
                        </Label>
                        <Input
                          id="website"
                          type="url"
                          placeholder="https://example.com"
                          className="h-11 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="description"
                          className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                          <Building2
                            size={16}
                            className="text-purple-600 dark:text-purple-400"
                          />
                          Company Description
                        </Label>
                        <Textarea
                          id="description"
                          placeholder="Tell us about your company..."
                          className="min-h-[100px] bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 resize-none"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
                      </div>
                    </div>

                    <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsDialogOpen(false);
                          clearData();
                        }}
                        className="w-full sm:w-auto order-2 sm:order-1"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={addCompany}
                        disabled={
                          btnLoading ||
                          !name ||
                          !description ||
                          !website ||
                          !logo
                        }
                        className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg order-1 sm:order-2"
                      >
                        {btnLoading ? (
                          <span className="flex items-center gap-2">
                            <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            Adding...
                          </span>
                        ) : (
                          "Add Company"
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </CardHeader>

        {/* Companies Grid */}
        <CardContent className="p-4 sm:p-6 lg:p-8">
          {companies.length > 0 ? (
            <div className="grid gap-4 sm:gap-6">
              {companies.map((company) => (
                <div
                  key={company.company_id}
                  className="group relative overflow-hidden bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 sm:p-6 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300"
                >
                  {/* Decorative gradient */}
                  <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-linear-to-br from-blue-400/10 to-indigo-400/10 dark:from-blue-600/10 dark:to-indigo-600/10 rounded-bl-full blur-2xl" />

                  <div className="relative flex flex-col sm:flex-row items-start gap-4">
                    {/* Company Logo */}
                    <div className="shrink-0">
                      <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 p-0.5 shadow-lg">
                        <div className="h-full w-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                          {company.logo ? (
                            <img
                              src={company.logo}
                              alt={company.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Company Info */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white truncate">
                          {company.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                          {company.description}
                        </p>
                      </div>

                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium group-hover:underline break-all"
                      >
                        <Globe size={14} className="shrink-0" />
                        <span className="truncate">{company.website}</span>
                      </a>
                    </div>

                    {/* Delete Button */}
                    <div className="flex gap-2">
                      <Link href={`/company/${company.company_id}`}>
                        <Button
                          variant="outline"
                          size="icon"
                          className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-xl"
                          aria-label="Delete company"
                        >
                          <Eye size={16} className="sm:h-[18px] sm:w-[18px]" />
                        </Button>
                      </Link>

                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() =>
                          deleteCompany(company.company_id.toString())
                        }
                        disabled={btnLoading}
                        className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-xl"
                        aria-label="Delete company"
                      >
                        <Trash2 size={16} className="sm:h-[18px] sm:w-[18px]" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 mb-4">
                <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                No companies yet
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6 px-4">
                Start by adding your first company to showcase your business
              </p>
              {companies.length < 3 && (
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                >
                  <Plus size={18} className="mr-2" />
                  Add Your First Company
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CompanyPage;
